"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = __importDefault(require("ws"));
const readline_1 = __importDefault(require("readline"));
const socket = new ws_1.default("ws://localhost:8080");
const rl = readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout
});
socket.onopen = () => {
    console.log("Connected to server! You can start chatting.\n");
    // Read input from client terminal and send to server
    rl.on("line", (input) => {
        socket.send(input);
    });
};
socket.onmessage = (event) => {
    console.log(`Server: ${event.data}`);
};
socket.onerror = (err) => {
    console.error("WebSocket error:", err);
};
socket.onclose = () => {
    console.log("Connection closed");
    rl.close();
    process.exit(0);
};
