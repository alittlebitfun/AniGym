"""BEAT events stay on the origin. Only the local admin CLI returns aggregates."""
import hashlib
import json
import re
import sqlite3
import sys
from contextlib import closing
from datetime import datetime, timezone, timedelta
from pathlib import Path

ZONE=timezone(timedelta(hours=8))
TRACKS={
    'flare':'耀斑 · 全曲',
    'flare-1':'耀斑 · 第 1 关','flare-2':'耀斑 · 第 2 关','flare-3':'耀斑 · 第 3 关',
    'robin-cosmos':'在银河中孤独摇摆','robin-heart':'使一颗心免于哀伤',
    'robin-hope':'希望有羽毛和翅膀','robin-wind':'唯有追赶风的方向',
    'skyline':'逆光宣言 · 工位勾脚','fireline':'赤焰脉冲 · 坐姿举拳',
    'hiit':'脉冲接力 · HIIT','remix':'脉冲接力 · 动作混音',
    'auto':'自定义 BEAT',
    'lift':'节奏提肛','quad':'四档律动 · 体验',
    'quad-9':'四档律动 · 9 分钟','quad-18':'四档律动 · 18 分钟','quad-27':'四档律动 · 27 分钟',
}
SOURCES={'xhs':'小红书','bili':'B 站','douyin':'抖音','x':'X','youtube':'YouTube',
         'instagram':'Instagram','wechat':'微信 / 公众号','github':'GitHub',
         'reddit':'Reddit','linkedin':'LinkedIn','facebook':'Facebook','tiktok':'TikTok',
         'search':'搜索引擎','other':'其他外部来源','direct':'直接访问 / 来源未知'}

def initialize(path, now=None):
    now=now or datetime.now(ZONE)
    with closing(sqlite3.connect(path)) as db, db:
        db.executescript("""
          PRAGMA journal_mode=WAL;
          CREATE TABLE IF NOT EXISTS coverage(since TEXT NOT NULL, id INTEGER PRIMARY KEY CHECK(id=1));
          CREATE TABLE IF NOT EXISTS plays(
            session BLOB PRIMARY KEY, player BLOB NOT NULL, day TEXT NOT NULL,
            track TEXT NOT NULL, source TEXT NOT NULL, finished INTEGER NOT NULL
          ) WITHOUT ROWID;
          CREATE INDEX IF NOT EXISTS by_day ON plays(day);
          CREATE INDEX IF NOT EXISTS by_player ON plays(player,day);
        """)
        db.execute("INSERT OR IGNORE INTO coverage VALUES(?,1)",(now.isoformat(timespec='seconds'),))

def record(path,event,now=None):
    if not isinstance(event,dict) or set(event)!={'action','session','player','track','source','started'}:
        raise ValueError('fields')
    if (event['action'] not in ('beat_start','beat_finish')
        or any(type(event[k]) is not str or not re.fullmatch('[a-f0-9]{32}',event[k]) for k in ('session','player'))
        or type(event['started']) is not int
        or type(event['track']) is not str or event['track'] not in TRACKS
        or type(event['source']) is not str or event['source'] not in SOURCES):
        raise ValueError('invalid event')
    now=now or datetime.now(ZONE)
    # Avoid retaining client identifiers, individual timestamps or raw referrers.
    digest=lambda v: hashlib.sha256(('anigym/beat/'+v).encode()).digest()[:16]
    player=digest(event['player'])
    session=digest(event['player']+':'+event['session'])
    with closing(sqlite3.connect(path,timeout=4)) as db, db:
        since=datetime.fromisoformat(db.execute('SELECT since FROM coverage').fetchone()[0])
        # Allow bounded re-delivery after a network interruption, including midnight.
        client=event['started']
        instant=datetime.fromtimestamp(client,ZONE) if 0<=now.timestamp()-client<=21600 else now
        day=max(since,instant).date().isoformat()
        db.execute('DELETE FROM plays WHERE day < ?',((now.date()-timedelta(days=119)).isoformat(),))
        # The finish also carries the original start. Duplicates and reversed
        # network order cannot double count or demote a completed round.
        db.execute("""INSERT INTO plays VALUES(?,?,?,?,?,?)
          ON CONFLICT(session) DO UPDATE SET finished=1
            WHERE excluded.finished=1 AND finished=0""",
          (session,player,day,event['track'],event['source'],int(event['action']=='beat_finish')))

def totals(db,first,last,keys):
    dims=', '.join([*keys,'day'])
    q=f"""
      WITH per_player AS (
       SELECT {dims}, player, COUNT(*) n, SUM(finished) f
       FROM plays WHERE day BETWEEN ? AND ? GROUP BY {dims},player
      )
      SELECT {dims}, COUNT(*) players, SUM(f>0) finished_players,
             SUM(n>1) repeat_players,
             SUM(EXISTS(SELECT 1 FROM plays a WHERE a.player=p.player AND
               a.day>=date(p.day,'-30 days') AND a.day<p.day)) returning_players,
             SUM(n) plays, SUM(f) finishes
      FROM per_player p GROUP BY {dims} ORDER BY day,players DESC,plays DESC,{dims}
    """
    for row in db.execute(q,(first,last)):
        yield dict(row)

def report(path,now=None):
    now=now or datetime.now(ZONE)
    with closing(sqlite3.connect(Path(path).resolve().as_uri()+'?mode=ro',uri=True,timeout=4)) as db:
        db.row_factory=sqlite3.Row
        db.execute("PRAGMA query_only=ON")
        db.execute("BEGIN")
        start=db.execute("SELECT since FROM coverage").fetchone()[0]
        since=datetime.fromisoformat(start).date()
        first=max(since,now.date()-timedelta(days=89))
        days={}
        for i in range((now.date()-first).days+1):
            day=(first+timedelta(days=i)).isoformat()
            days[day]=dict(date=day,players=0,finished_players=0,repeat_players=0,
                returning_players=0,plays=0,finishes=0,tracks=[],sources=[],pairs=[])
        for name,keys in [('',[]),('tracks',['track']),('sources',['source']),('pairs',['track','source'])]:
            for entry in totals(db,first.isoformat(),now.date().isoformat(),keys):
                day=days[entry.pop('day')]
                if name:day[name].append(entry)
                else:day.update(entry)
    return dict(as_of=now.isoformat(timespec='seconds'),since=since.isoformat(),since_at=start,
                tracks=TRACKS,sources=SOURCES,days=list(days.values()))

if __name__=='__main__' and sys.argv[1:2]==['report']:
    print(json.dumps(report(sys.argv[2]),ensure_ascii=False,separators=(',',':')))
