let io;

function init(socketServer) {
  io = socketServer;
}

async function sendProgress(userId, payload) {
  if (!io) {
    console.error("❌ Socket.io not initialized");
    return;
  }

  const room = String(userId);

  console.log(`📡 Emitting to ${room}:`, payload.type,payload.percent);

  io.to(room).emit("progress", payload);
}

module.exports = { init, sendProgress };