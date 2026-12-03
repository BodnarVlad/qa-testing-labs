import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit


posts = [
    {"userId": (number - 1) // 10 + 1, "id": number, "title": f"Test post {number}", "body": "Demo data"}
    for number in range(1, 101)
]


class DemoAPI(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self):
        request = urlsplit(self.path)
        if request.path == "/posts":
            status, data = 200, posts
        elif request.path == "/comments":
            values = parse_qs(request.query).get("postId", [])
            if len(values) == 1 and values[0].isdecimal() and 1 <= int(values[0]) <= 100:
                number = int(values[0])
                status, data = 200, [
                    {"postId": number, "id": (number - 1) * 5 + offset,
                     "name": f"Test comment {offset}", "email": "qa@example.com", "body": "Demo data"}
                    for offset in range(1, 6)
                ]
            else:
                status, data = 400, {"error": "A valid postId is required"}
        else:
            status, data = 404, {"error": "Unknown endpoint"}
        payload = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def log_message(self, format, *args):
        pass


class DemoServer(ThreadingHTTPServer):
    request_queue_size = 128


if __name__ == "__main__":
    with DemoServer(("127.0.0.1", 18765), DemoAPI) as server:
        server.serve_forever()
