import type { Room } from "../src/types";
import type { Player } from "../src/types";

type PlaygroundProps = {
  game: Room | null;
  setGame: React.Dispatch<React.SetStateAction<Room | null>>;
  myId: string;
};
function Playground({ game , myId}: PlaygroundProps) {
  const players = game?.players || [];

  const myIndex = players.findIndex((p) => p.id === myId);

  const sortedPlayers =
    myIndex === -1
      ? players
      : [
          ...players.slice(myIndex),
          ...players.slice(0, myIndex),
        ];

  const positions = [
    "bottom-4 left-1/2 -translate-x-1/2",
    "right-4 top-1/2 -translate-y-1/2",
    "top-4 left-1/2 -translate-x-1/2",
    "left-4 top-1/2 -translate-y-1/2",
  ];

  return (
    <div className="w-full mt-4 flex items-center justify-center">
      <div className="relative max-w-[800px] w-full h-[600px] bg-[#00a000] border-4 border-white rounded-3xl shadow-[0_0_10px_rgba(0,0,0,0.8)]">

        {/* CENTER */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-32 bg-white rounded-lg shadow-lg flex items-center justify-center">
            Pile
          </div>
        </div>

        {/* PLAYERS */}
        {sortedPlayers.map((player, index) => (
          <div
            key={player.id}
            className={`absolute ${positions[index]}`}
          >
            <img
              src={player.avatar}
              className="w-14 h-14 rounded-full"
            />
          </div>
        ))}

      </div>
    </div>
  );
}
export default Playground;
