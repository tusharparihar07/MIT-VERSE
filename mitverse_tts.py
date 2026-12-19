import asyncio
import hashlib
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import edge_tts

VOICES = {
    "steave": {"voice": "en-IN-PrabhatNeural", "rate": "-11%", "pitch": "-12Hz", "volume": "-4%"},
    "alex": {"voice": "en-IN-NeerjaNeural", "rate": "-5%", "pitch": "-1Hz", "volume": "-10%"},
}

CACHE = {}


async def synth(text: str, cfg: dict) -> bytes:
    key = hashlib.sha256(f"{cfg['voice']}::{cfg['rate']}::{cfg['pitch']}::{text}".encode("utf-8")).hexdigest()
    if key in CACHE:
        return CACHE[key]
    comm = edge_tts.Communicate(
        text=text,
        voice=cfg["voice"],
        rate=cfg["rate"],
        pitch=cfg["pitch"],
        volume=cfg["volume"],
    )
    chunks = []
    async for msg in comm.stream():
        if msg["type"] == "audio":
            chunks.append(msg["data"])
    data = b"".join(chunks)
    if len(CACHE) > 250:
        CACHE.clear()
    CACHE[key] = data
    return data


class TtsHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/health":
            body = b'{"ok":true,"engine":"edge-tts-soft"}'
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        if parsed.path == "/api/tts":
            qs = urllib.parse.parse_qs(parsed.query)
            text = (qs.get("text", [""])[0] or "").strip()[:550]
            persona = (qs.get("persona", ["alex"])[0] or "alex").lower()
            if not text:
                self.send_error(400, "Missing text")
                return
            cfg = VOICES.get(persona, VOICES["alex"])
            try:
                audio = asyncio.run(synth(text, cfg))
                self.send_response(200)
                self.send_header("Content-Type", "audio/mpeg")
                self.send_header("Content-Length", str(len(audio)))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                self.wfile.write(audio)
            except Exception as exc:
                self.send_error(500, str(exc))
            return

        self.send_error(404, "Not found")


if __name__ == "__main__":
    srv = ThreadingHTTPServer(("127.0.0.1", 8773), TtsHandler)
    print("MITVERSE Soft Neural Voice API listening on http://127.0.0.1:8773", flush=True)
    srv.serve_forever()
