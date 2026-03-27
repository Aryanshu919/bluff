import React from "react";
import { socket } from "../src/socket";


const JoinRoomModalq = ({
  setIsJoinModalOpen,
}: {
  setIsJoinModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [joinRoom, setJoinRoom] = React.useState("");

  const joinRoomHandler = (name: string) => () => {
    if (!name.trim()) return alert("Room name cannot be empty");
    socket.emit("join-room", name);
    setIsJoinModalOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white relative rounded-lg p-6 w-[400px]">
        <button
          onClick={() => setIsJoinModalOpen(false)}
          className="group flex cursor-pointer justify-center items-center absolute top-2 right-2 bg-red-400 h-5 w-5 rounded-full"
        >
          <div className="opacity-0 mb-1 group-hover:opacity-100 transition-opacity duration-200 text-gray-300">
            x
          </div>
        </button>
        <h2 className="text-2xl font-bold mb-4">Join Room</h2>

        <input
          value={joinRoom}
          onChange={(e) => setJoinRoom(e.target.value)}
          type="text"
          placeholder="Example: Axdft"
          className="w-full border border-gray-300 rounded-md p-2 mb-4"
        />
        <button
          onClick={joinRoomHandler(joinRoom)}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
        >
          Join
        </button>
      </div>
    </div>
  );
};

export default JoinRoomModalq;
