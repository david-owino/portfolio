// Stand-in for the Resend API during e2e tests. Never contacts a real provider.
// Responds 200, or 500 when the sender's address starts with "fail@" (to test the error path).
import { createServer } from "node:http";

const port = Number(process.env.MOCK_EMAIL_PORT || 4599);
createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    if (req.method === "GET") return res.writeHead(200).end("ok");
    let payload = {};
    try {
      payload = JSON.parse(body);
    } catch {}
    const fail = typeof payload.reply_to === "string" && payload.reply_to.startsWith("fail@");
    res.writeHead(fail ? 500 : 200, { "Content-Type": "application/json" }).end(JSON.stringify({ id: "mock" }));
  });
}).listen(port, "127.0.0.1", () => console.log(`mock email server on ${port}`));
