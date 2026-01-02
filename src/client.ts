import WebSocket from "ws";
import readline from "readline";
const socket = new WebSocket("ws://localhost:8080");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
socket.onopen = () => {
    console.log("Connected to server! You can start chatting.\n");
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