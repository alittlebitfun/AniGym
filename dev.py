"""Loopback-only preview of AniGym with its same-origin course counters."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
import os

ROOT = Path(__file__).resolve().parent / "mini"
PORT = int(os.getenv("MINI_PORT", "8737"))
origin = f"http://127.0.0.1:{PORT}"
os.environ["MINI_ORIGIN"] = origin
from community import server


class Preview(server.Handler, SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def translate_path(self, path):
        # The local test song is never part of the public mini/ tree.
        name = urlsplit(path).path
        if name in {f"/audio/{song}-100.mp3" for song in ("flare", "robin-cosmos", "robin-heart", "robin-hope", "robin-wind")}:
            return str(ROOT.parent / ".local-beat" / Path(name).name)
        return super().translate_path(path)

    def static(self, head=False):
        path = urlsplit(self.path).path
        if path in ("/", "/mini"):
            self.send_response(302)
            self.send_header("Location", "/mini/")
            self.end_headers()
            return
        if not path.startswith("/mini/"):
            return self.send_error(404)
        self.path = self.path[len("/mini"):]
        if head:
            return SimpleHTTPRequestHandler.do_HEAD(self)
        return SimpleHTTPRequestHandler.do_GET(self)

    def list_directory(self, path):
        return self.send_error(404)

    def do_HEAD(self):
        self.static(head=True)

    def do_GET(self):
        if self.path == server.PATH:
            return super().do_GET()
        self.static()


if __name__ == "__main__":
    server.initialize()
    # A cold player load opens many module requests at once.
    ThreadingHTTPServer.request_queue_size = 64
    with ThreadingHTTPServer(("127.0.0.1", PORT), Preview) as httpd:
        print(f"Open {origin}/mini/  (Ctrl+C to stop)", flush=True)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
