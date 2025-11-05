import express from "express";
import http from "http";
import { engine } from "express-handlebars";
import { Server } from "socket.io";
import viewsRouter from "./routes/views.router.js";

const app = express();
const server = http.createServer(app);

//input output
const io = new Server(server);

app.use(express.static("public"));

//handlebars config
app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

const messages = [];

//websockets desde el servidor
io.on("connection", (socket) => {
  //emitimos el historial de mensajes
  socket.emit("message history",messages)

  //escuchamos un evento
  console.log("Nuevo cliente conectado " + socket.id);
  socket.on("new message", (data) => {
    messages.push(data);

  //transmitimos el mensaje a todos 
  io.emit("broadcast new message",data)

  });
});

//end points
app.use("/", viewsRouter);

server.listen(8080, () => {
  console.log("Servidor iniciado correctamente");
});
