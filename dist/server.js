"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = __importStar(require("ws"));
const http_1 = __importDefault(require("http"));
const readline_1 = __importDefault(require("readline"));
const server = http_1.default.createServer();
const wss = new ws_1.WebSocketServer({ server });
let clientSocket = null;
// Setup readline for server input
const rl = readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout
});
wss.on("connection", (socket) => {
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
// Read input from server terminal and send to client
rl.on("line", (input) => {
    if (clientSocket && clientSocket.readyState === ws_1.default.OPEN) {
        clientSocket.send(input);
    }
    else {
        console.log("No client connected yet.");
    }
});
server.listen(8080, () => {
    console.log("WebSocket server running on ws://localhost:8080");
    console.log("Waiting for client to connect...\n");
});
