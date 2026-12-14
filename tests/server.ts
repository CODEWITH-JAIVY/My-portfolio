import next from "next";
import { createServer } from "node:http";
import { once } from "node:events";

export default async function startServer() {
  const app = next({ dev: false, hostname: "127.0.0.1", port: 3214 });
  await app.prepare();
  const server = createServer(app.getRequestHandler());
  server.listen(3214, "127.0.0.1");
  await once(server, "listening");
  return async () => {
    server.closeAllConnections();
    server.close();
    await app.close();
  };
}
