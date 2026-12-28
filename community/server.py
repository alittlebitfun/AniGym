"""Anonymous AniGym course counters. No dependency on the OpenGym accounts DB."""
if __package__:
    from . import beat_metrics
else:
    import beat_metrics
import hashlib
import json
import os
import re
import sqlite3
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from contextlib import closing
from pathlib import Path

COURSES = json.loads(Path(__file__).with_name("courses.json").read_text())
DB = os.getenv("MINI_DB", "counters.sqlite")
ORIGIN = os.getenv("MINI_ORIGIN", "http://127.0.0.1:8737")
PATH = "/mini/api/courses"
BEAT_DB = os.getenv("MINI_BEAT_DB",str(Path(DB).with_name("beat.sqlite")))
lock = threading.Lock()
buckets = {}

def initialize():
    beat_metrics.initialize(BEAT_DB)
    with closing(sqlite3.connect(DB)) as db:
        db.executescript("""
          PRAGMA journal_mode=WAL;
          CREATE TABLE IF NOT EXISTS totals(course TEXT PRIMARY KEY, practices INTEGER DEFAULT 0);
          CREATE TABLE IF NOT EXISTS favorites(course TEXT, token TEXT, PRIMARY KEY(course, token));
          CREATE TABLE IF NOT EXISTS recent(token TEXT PRIMARY KEY, expires INTEGER);
          CREATE INDEX IF NOT EXISTS expiry ON recent(expires);
        """)
        with db:
            db.executemany("INSERT OR IGNORE INTO totals(course) VALUES (?)", [(c,) for c in COURSES])

def stats(event=None):
    with closing(sqlite3.connect(DB, timeout=4)) as db, db:
        if event:
            course,action,key = event
            token = hashlib.sha256((course+":"+key).encode()).hexdigest()
            if action == "practice":
                now = int(time.time())
                db.execute("DELETE FROM recent WHERE expires < ?",(now,))
                if db.execute("INSERT OR IGNORE INTO recent VALUES(?,?)",(token,now+3*86400)).rowcount:
                    db.execute("UPDATE totals SET practices=practices+1 WHERE course=?",(course,))
            elif action == "favorite":
                db.execute("INSERT OR IGNORE INTO favorites VALUES(?,?)",(course,token))
            else:
                db.execute("DELETE FROM favorites WHERE course=? AND token=?",(course,token))
        rows=db.execute("""SELECT t.course,t.practices,count(f.token) FROM totals t
                             LEFT JOIN favorites f ON f.course=t.course GROUP BY t.course""")
        return {c:[p,f] for c,p,f in rows if c in COURSES}

def allowed(client):
    # Reverse proxy supplies the client address. Only minute buckets in RAM.
    now=int(time.monotonic()//60)
    with lock:
        if buckets.get("minute")!=now:
            buckets.clear()
            buckets["minute"]=now
        k=hash(client)
        buckets[k]=1+buckets.get(k,0)
        return buckets[k]<=60

class Handler(BaseHTTPRequestHandler):
    def setup(self):
        super().setup()
        self.connection.settimeout(6)

    def log_message(self,*args):
        pass

    def reply(self,code,data=None):
        raw=json.dumps(data or {},separators=(',',':')).encode()
        self.send_response(code)
        self.send_header('Content-Type','application/json')
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Content-Length',str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        if self.path!=PATH:return self.reply(404)
        self.reply(200,stats())

    def do_POST(self):
        if self.path!=PATH:return self.reply(404)
        if self.headers.get('Origin')!=ORIGIN:return self.reply(403)
        if self.headers.get_content_type()!='application/json':return self.reply(415)
        if not allowed(self.headers.get('X-Mini-Client', self.client_address[0])):return self.reply(429)
        try:
            length=int(self.headers.get('Content-Length','0'))
            if not 1<=length<=256:return self.reply(413)
            item=json.loads(self.rfile.read(length))
            if isinstance(item,dict) and item.get('action') in ('beat_start','beat_finish'):
                beat_metrics.record(BEAT_DB,item)
                return self.reply(200,{'ok':True})
            if not isinstance(item,dict) or set(item)!={'course','action','key'}:return self.reply(400)
            c,action,key=item['course'],item['action'],item['key']
            if c not in COURSES or action not in ('favorite','unfavorite','practice') or not re.fullmatch('[a-f0-9]{32}',key):
                return self.reply(400)
        except (TypeError,ValueError,RecursionError):
            return self.reply(400)
        self.reply(200,stats((c,action,key)))

if __name__=='__main__':
    initialize()
    ThreadingHTTPServer((os.getenv('MINI_BIND','127.0.0.1'),int(os.getenv('MINI_PORT','8080'))), Handler).serve_forever()
