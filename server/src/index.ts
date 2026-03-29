import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

import {
  rooms,
  createRoom,
  joinRoom,
  startGame,
  playCards,
  callBluff,
} from "./game.js";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
    
  console.log("New client connected:", socket.id);
  const playerId = socket.id;


  socket.on("create-room", (roomId: string) => {
    createRoom(roomId);
    console.log("Player id :", playerId);
    joinRoom(roomId, playerId);

    socket.join(roomId);
    io.to(roomId).emit("room-update", rooms[roomId]);
  });

  socket.on("join-room", (roomId: string, imageUrl: string) => {
    joinRoom(roomId, playerId);

    socket.join(roomId);
    io.to(roomId).emit("room-update", rooms[roomId]);
  });

  socket.on("start-game", (roomId: string) => {
    const updatedRoom = startGame(roomId);
    io.to(roomId).emit("game-update", updatedRoom);
  });

  socket.on(
    "play-cards",
    (data: { roomId: string; cards: string[]; declaredRank: string }) => {
      console.log("cards played:", data.cards);
      playCards(data.roomId, playerId, data.cards, data.declaredRank);
      io.to(data.roomId).emit("game-update", rooms[data.roomId]);
    }
  );

  socket.on("call-bluff", (roomId: string) => {
    const result = callBluff(roomId, playerId);

    io.to(roomId).emit("bluff-result", result);
    io.to(roomId).emit("game-update", rooms[roomId]);
  });

//   socket.on("disconnect", () => {
//     console.log("Disconnected:", playerId);
//   });
});



server.listen(3001, () => {
  console.log("Server running on port 3001");
});