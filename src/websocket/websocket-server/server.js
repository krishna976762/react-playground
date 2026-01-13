const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

let userCount = 0;

wss.on("connection", (ws) => {
  userCount++;
  ws.userId = `User-${userCount}`;

  console.log(`${ws.userId} connected`);

  // Send user id to client
  ws.send(
    JSON.stringify({
      type: "init",
      user: ws.userId,
    })
  );

  ws.on("message", (data) => {
    const message = JSON.parse(data.toString());

    const payload = {
      type: "message",
      user: ws.userId,
      text: message.text,
      time: new Date().toISOString(),
    };

    // Broadcast
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(payload));
      }
    });
  });

  ws.on("close", () => {
    console.log(`${ws.userId} disconnected`);
  });
});

console.log("WS server running on ws://localhost:8080");
