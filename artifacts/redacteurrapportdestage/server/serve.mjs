import { createServer } from "http";
import { readFileSync } from "fs";
import { extname, join } from "path";

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = new URL("../dist", import.meta.url).pathname;

const MIME = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
};

const server = createServer((req, res) => {
  let url = req.url || "/";
  if (url.startsWith("/redacteurrapportdestage/")) {
    url = url.slice("/redacteurrapportdestage".length);
  }

  const filePath = join(PUBLIC_DIR, url === "/" ? "index.html" : url);
  const ext = extname(filePath).toLowerCase();

  try {
    const content = readFileSync(filePath);
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=31536000",
    });
    res.end(content);
  } catch {
    // SPA fallback
    try {
      const html = readFileSync(join(PUBLIC_DIR, "index.html"), "utf-8");
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(html);
    } catch {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end("<h1>404 Not Found</h1>");
    }
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
