const { createServer } = require("http");
const next = require("next");
const { Server } = require("socket.io");

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "localhost";
const port = parseInt(process.env.PORT || "3000", 10);

const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer(handler);
  const io = new Server(httpServer, {
    path: "/api/socket",
    addTrailingSlash: false,
  });

  // Make io available to API routes
  global.io = io;

  io.on("connection", (socket) => {
    const auth = socket.handshake.auth || {};
    socket.userId = auth.userId;
    socket.adminId = auth.adminId;

    socket.on("join:chat", (chatId) => {
      if (chatId) socket.join(`chat:${chatId}`);
    });

    socket.on("leave:chat", (chatId) => {
      if (chatId) socket.leave(`chat:${chatId}`);
    });

    socket.on("typing:start", ({ chatId }) => {
      if (chatId) socket.to(`chat:${chatId}`).emit("typing:start", { userId: socket.userId, adminId: socket.adminId });
    });

    socket.on("typing:stop", ({ chatId }) => {
      if (chatId) socket.to(`chat:${chatId}`).emit("typing:stop", { userId: socket.userId, adminId: socket.adminId });
    });
  });

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, hostname, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
    });
});
