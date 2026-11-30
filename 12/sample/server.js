// 12회 테스트 시연용 서버 — public 폴더의 파일을 http://localhost:3000 으로 보여 준다.
// 따로 설치할 것이 없다. 켜기: npm run dev · 끄기: Ctrl+C
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const PUBLIC = path.join(__dirname, "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };

http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  const file = path.join(PUBLIC, url === "/" ? "index.html" : url);
  if (!file.startsWith(PUBLIC) || !fs.existsSync(file)) {
    res.writeHead(404); res.end("없는 주소입니다"); return;
  }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "text/plain" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`서비스가 켜졌습니다: http://localhost:${PORT}`));
