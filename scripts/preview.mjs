/** Serves the exported site in /out the way the web server does. Run `npm run build` first. */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const root = join(fileURLToPath(new URL("..", import.meta.url)), "out");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".json": "application/json",
  ".webp": "image/webp",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

createServer((request, response) => {
  let file;
  try {
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    file = normalize(join(root, decodeURIComponent(pathname)));
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const found = file.startsWith(root + sep) && existsSync(file);
  if (!found) file = join(root, "404.html");

  const type = types[extname(file)] ?? "application/octet-stream";
  const compress = /text|javascript|json|xml/.test(type) && /gzip/.test(request.headers["accept-encoding"] ?? "");
  response.writeHead(found ? 200 : 404, {
    "Content-Type": type,
    ...(compress && { "Content-Encoding": "gzip" }),
  });
  const stream = createReadStream(file);
  if (compress) stream.pipe(createGzip()).pipe(response);
  else stream.pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`Preview: http://localhost:${port}`));
