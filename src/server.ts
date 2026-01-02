import WebSocket, { WebSocketServer } from "ws";
import http from "http";
import readline from "readline";

const server = http.createServer();
const wss = new WebSocketServer({ server });

let clientSocket: WebSocket | null = null;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

wss.on("connection", (socket: WebSocket) => {
    console.log("Client connected! You can start chatting.\n");
    clientSocket = socket;

    socket.on("message", (data) => {
        console.log(`Client: ${data.toString()}`);
    });

    socket.on("close", () => {
        console.log("Client disconnected");
        clientSocket = null;
    });

    socket.on("error", (err) => {
        console.error("Socket error:", err);
    });
});

rl.on("line", (input) => {
    if (clientSocket && clientSocket.readyState === WebSocket.OPEN) {
        clientSocket.send(input);
    } else {
        console.log("No client connected yet.");
    }
});

server.listen(8080, () => {
    console.log("WebSocket server running on ws://localhost:8080");
    console.log("Waiting for client to connect...\n");
});