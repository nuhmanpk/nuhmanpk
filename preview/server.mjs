import { readFileSync, statSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { marked } from "marked";
const read = (file) => readFileSync(file, "utf8");
const rev = () =>
  ["README.md", "preview/page.html", ...readdirSync("assets").map((x) => "assets/" + x)]
    .map((x) => statSync(x).mtimeMs)
    .join("-");
createServer((req, res) => {
  const url = req.url.split("?")[0];
  function send(mime, data) {
    res.writeHead(200, {
      "Content-Type": mime,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(data);
  }
  try {
    if (url === "/show") return send("text/html; charset=utf-8", read("preview/show.html"));
    if (url === "/favicon.ico") {
      res.writeHead(204);
      res.end();
      return;
    }
    if (url === "/version") return send("text/plain", rev());
    if (/^\/assets\/[a-z-]+\.svg$/.test(url)) return send("image/svg+xml", read(url.slice(1)));
    if (url === "/md.css")
      return send("text/css", read("node_modules/github-markdown-css/github-markdown.css"));
    if (url === "/" || url === "/current") {
      const body = marked
        .parse(read("README.md"))
        .replace(
          /href="\.\/(src|profile.json|\.github\/workflows\/profile.yml)"/g,
          'href="https://github.com/nuhmanpk/nuhmanpk/tree/main/$1"',
        );
      return send(
        "text/html; charset=utf-8",
        read("preview/page.html")
          .replace("VERSION", rev())
          .replace("CONTENT", () => body),
      );
    }
  } catch (e) {
    console.error(e.message);
  }
  res.writeHead(404);
  res.end();
}).listen(4183, "127.0.0.1", () => console.log("http://127.0.0.1:4183/"));
