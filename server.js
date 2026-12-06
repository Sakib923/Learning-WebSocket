import { WebSocketServer, WebSocket } from "ws";
const PORT = 8080;

const wss = new WebSocketServer({ port: PORT})

//Connection Event
wss.on('connection', (socket, request) => {
    const ip = request.socket.remoteAddress;

    socket.on('message', (rawData) => {
        const message = rawData.toString()
        console.log({rawData})

        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN){
                client.send(`server Broadcast: ${message}`)
            }
        })
    })

    socket.on('error', (err) => {
        console.log(`Error: ${err}: ${ip}`)
    })

    socket.on('close', () => {
        console.log('Client disconnected');
    })


})
/*

const socket = new WebSocket('ws://localhost:8080');

socket.onMessage = (event) => {
    console.log('Message from Server: ', event.data);
}

socket.onOpen = () => {
    socket.send('Hello from Microsoft Edge console');
}

*/



console.log(`Websocket server is live on ws://localhost:${PORT}`)
