import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.env.PORT ?? 3000);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

async function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  const candidates = [];

  if (clean.endsWith("/")) {
    candidates.push(path.join(root, clean, "index.html"));
  } else {
    candidates.push(path.join(root, clean));
    candidates.push(`${path.join(root, clean)}.html`);
    candidates.push(path.join(root, clean, "index.html"));
  }

  for (const candidate of candidates) {
    try {
      const info = await stat(candidate);
      if (info.isFile()) return candidate;
    } catch {
      /* try next */
    }
  }
  return null;
}

createServer(async (request, response) => {
  const file = await resolveFile(request.url ?? "/");

  if (!file) {
    const notFound = path.join(root, "404.html");
    try {
      const data = await readFile(notFound);
      response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
      response.end(data);
    } catch {
      response.writeHead(404, { "content-type": "text/plain" });
      response.end("404");
    }
    return;
  }

  try {
    const data = await readFile(file);
    response.writeHead(200, {
      "content-type": TYPES[path.extname(file)] ?? "application/octet-stream",
      "cache-control": "no-store",
    });
    response.end(data);
  } catch {
    response.writeHead(500);
    response.end("500");
  }
}).listen(port, () => {
  console.log(`Previewing ./out on http://localhost:${port}`);
});
