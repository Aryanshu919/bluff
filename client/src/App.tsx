import { useEffect, useState } from "react";
import { socket } from "./socket";
import Playground from "../components/Playground";
import CreateRoomModal from "../components/CreateRoomModal";
import JoinRoomModalq from "../components/JoinRoomModal";
import type { Player } from "./types";
import type { Room } from "./types"


function App() {
  // const [roomId] = useState("room1");
  const [game, setGame] = useState<Room | null>(null);
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [declaredRank, setDeclaredRank] = useState("A");


  //create room modal state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);

  // join room modal state
  const [isJoinModalOpen, setIsJoinModalOpen] = useState<boolean>(false);

  // player profile

  // opponent profile

useEffect(() => {
  const handleGameUpdate = (data: Room) => {
    console.log("GAME UPDATE:", data); // ✅ debug
    setGame(data);
  };

  const handleRoomUpdate = (data: Room) => {
    console.log("ROOM UPDATE:", data); // ✅ debug
     setGame(data);

  }

  const handleBluff = (res: any) => {
    if (!res) return;
    alert(res.isBluff ? "Bluff caught!" : "Wrong bluff!");
  };

  socket.on("room-update", handleRoomUpdate);
  socket.on("game-update", handleGameUpdate);

  socket.on("bluff-result", handleBluff);

  return () => {
    socket.off("game-update", handleGameUpdate);
    socket.off("bluff-result", handleBluff);
  };
}, []);

  const createRoom = () => socket.emit("create-room", roomId);
  const joinRoom = () => socket.emit("join-room", roomId);
  const startGame = () => socket.emit("start-game", roomId);

  const play = () => {
    if (!selectedCards.length) return;

    socket.emit("play-cards", {
      roomId,
      cards: selectedCards,
      declaredRank,
    });

    setSelectedCards([]);
  };

  const bluff = () => {
    socket.emit("call-bluff", roomId);
  };

  const toggleCard = (card: string) => {
    setSelectedCards((prev) =>
      prev.includes(card) ? prev.filter((c) => c !== card) : [...prev, card],
    );
  };

  const myId = socket.id!;
  const me = game?.players.find((p) => p.id === myId);
  console.log("my profile:", me);

  const opponent = game?.players.find((p) => p.id !== myId);

  return (
    // <div >
    //   <h1 className="text-2xl font-bold">Bluff Game</h1>

    //   <button onClick={createRoom}>Create</button>
    //   <button onClick={joinRoom}>Join</button>
    //   <button onClick={startGame}>Start</button>

    //   {game && (
    //     <>
    //       <h3>Turn: {game.currentTurn}</h3>

    //       {/* 🎴 Your Cards */}
    //       <div>
    //         <h3>Your Cards:</h3>
    //         {me?.hand.map((card) => (
    //           <button
    //             key={card}
    //             onClick={() => toggleCard(card)}
    //             style={{
    //               margin: 5,
    //               background: selectedCards.includes(card) ? "green" : "white",
    //             }}
    //           >
    //             {card}
    //           </button>
    //         ))}
    //       </div>

    //       {/* 🎯 Declared Rank */}
    //       <div>
    //         <h3>Declare Rank:</h3>
    //         <select
    //           value={declaredRank}
    //           onChange={(e) => setDeclaredRank(e.target.value)}
    //         >
    //           {[
    //             "A",
    //             "2",
    //             "3",
    //             "4",
    //             "5",
    //             "6",
    //             "7",
    //             "8",xf
    //             "9",
    //             "10",
    //             "J",
    //             "Q",
    //             "K",
    //           ].map((rank) => (
    //             <option key={rank} value={rank}>
    //               {rank}
    //             </option>
    //           ))}
    //         </select>
    //       </div>

    //       {/* ▶️ Play */}
    //       <button onClick={play}>Play Selected Cards</button>

    //       {/* 🤥 Bluff */}
    //       <button onClick={bluff}>Call Bluff</button>

    //       <pre>{JSON.stringify(game, null, 2)}</pre>
    //     </>
    //   )}
    // </div>
    <>
      {/* <Header /> */}
      <div className="w-full ">
        <h1 className="text-4xl text-center my-2 text-[#f4f4f4] font-nosifer">
          Bluff Game
        </h1>
        <div></div>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-rose-200 cursor-pointer rounded-lg tracking-tight px-2 py-1 text-[#333] font-geist font-semibold t shadow-md hover:bg-rose-300 transition"
        >
          Create Room
        </button>
        <button
          onClick={() => setIsJoinModalOpen(true)}
          className="bg-amber-200 cursor-pointer rounded-lg px-2 py-1  tracking-tight text-[#333] font-geist font-semibold shadow-md hover:bg-amber-300 transition"
        >
          Join Room
        </button>
        <button 
         onClick={() => game && socket.emit("start-game", game.id)}
        className="bg-emerald-200 cursor-pointer rounded-lg px-2 py-1   tracking-tight text-[#333] font-geist font-semibold shadow-md hover:bg-emerald-300 transition">
          Start Game
        </button>
      </div>

      <div className="relative">
        <Playground game={game} setGame={setGame} myId={myId} />
        {isCreateModalOpen && (
          <CreateRoomModal setIsCreateModalOpen={setIsCreateModalOpen} />
        )}
        {isJoinModalOpen && (
          <JoinRoomModalq setIsJoinModalOpen={setIsJoinModalOpen} />
        )}
      </div>
    </>
  );
}

export default App;
