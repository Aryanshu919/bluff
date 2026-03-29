import { useEffect, useRef, useState } from "react";
import type { Room } from "../src/types";

type PlaygroundProps = {
  game: Room | null;
  setGame: React.Dispatch<React.SetStateAction<Room | null>>;
  myId: string;
};
function Playground({ game, myId, setGame }: PlaygroundProps) {
  const players = game?.players || [];
  const [isDealing, setIsDealing] = useState(false);
  const [dealtCards, setDealtCards] = useState<
    { id: number; playerIndex: number; delay: number }[]
  >([]);

  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [declaredRank, setDeclaredRank] = useState("A");
  const [tableCards, setTableCards] = useState<string[]>([]);

  const hasDealtRef = useRef(false);

  const myIndex = players.findIndex((p) => p.id === myId);

  const sortedPlayers =
    myIndex === -1
      ? players
      : [...players.slice(myIndex), ...players.slice(0, myIndex)];

  const myCards = sortedPlayers[0]?.hand || [];

  const totalCards = sortedPlayers.reduce((acc, p) => acc + p.hand.length, 0);

  const getPositions = (count: number) => {
    if (count === 2) {
      return [
        "bottom-4 left-1/2 -translate-x-1/2",
        "top-16 left-[51%] -translate-x-1/2",
      ];
    }

    if (count === 3) {
      return [
        "bottom-4 left-1/2 -translate-x-1/2",
        "ttop-16 left-[51%] -translate-x-1/2",
        "left-4 top-1/2 -translate-y-1/2 rotate-90",
      ];
    }

    return [
      "bottom-4 left-1/2 -translate-x-1/2",
      "right-4 top-1/2 -translate-y-1/2 rotate-90",
      "top-16 left-[51%] -translate-x-1/2",
      "left-4 top-1/2 -translate-y-1/2 rotate-90",
    ];
  };

  const getAvatarPosition = (count: number) => {
    if (count === 2) {
      return [
        "bottom-4 left-1/2 -translate-x-1/2",
        "top-4 left-1/2 -translate-x-1/2",
      ];
    }

    if (count === 3) {
      return [
        "bottom-4 left-1/2 -translate-x-1/2",
        "top-4 left-1/2 -translate-x-1/2",
        "left-4 top-1/2 -translate-y-1/2",
      ];
    }

    return [
      "bottom-4 left-1/2 -translate-x-1/2",
      "right-4 top-1/2 -translate-y-1/2",
      "top-4 left-1/2 -translate-x-1/2",
      "left-4 top-1/2 -translate-y-1/2",
    ];
  };

  const toggleCardSelection = (index: number) => {
    setSelectedCards((prev) => {
      if (prev.includes(index)) {
        return prev.filter((i) => i !== index);
      } else {
        return [...prev, index];
      }
    });
  };

  const handlePlayCards = () => {
  if (!game || selectedCards.length === 0) return;

  setGame((prev) => {
    if (!prev) return prev;

    const myPlayer = prev.players.find((p) => p.id === myId);
    if (!myPlayer) return prev;

    // ✅ get played cards FIRST (before removing)
    const playedCards = selectedCards.map((i) => myPlayer.hand[i]);

    // ✅ update players
    const updatedPlayers = prev.players.map((player) => {
      if (player.id !== myId) return player;

      const remainingCards = player.hand.filter(
        (_, i) => !selectedCards.includes(i)
      );

      return {
        ...player,
        hand: remainingCards, // ✅ FIXED (was cards)
      };
    });

    return {
      ...prev,
      players: updatedPlayers,
      tableCards: [...(prev.tableCards || []), ...playedCards],
    };
  });

  setSelectedCards([]);
};

  const positions = getPositions(sortedPlayers.length);

  const avatarPositions = getAvatarPosition(sortedPlayers.length);

  //Dealing animation logic

  const startDealingAnimation = () => {
    setIsDealing(true);
    const tempCards: any[] = [];

    for (let i = 0; i < totalCards; i++) {
      const playerIndex = i % sortedPlayers.length;

      tempCards.push({
        id: i,
        playerIndex,
        delay: i * 120,
      });
    }

    setDealtCards(tempCards);

    setTimeout(
      () => {
        setIsDealing(false);
        setDealtCards([]);
      },
      totalCards * 120 + 500,
    );
  };

  const getDealTargets = (count: number) => {
    if (count === 2) {
      return [
        { x: 0, y: 220 },
        { x: 0, y: -220 },
      ];
    }

    if (count === 3) {
      return [
        { x: 0, y: 220 },
        { x: 0, y: -220 },
        { x: -300, y: 0 },
      ];
    }

    return [
      { x: 0, y: 220 },
      { x: 320, y: 0 },
      { x: 0, y: -220 },
      { x: -320, y: 0 },
    ];
  };

  const dealTargets = getDealTargets(sortedPlayers.length);

  useEffect(() => {
    if (!game) return;

    const hasCards = game.players.some((p) => p.hand.length > 0);

    if (hasCards && !hasDealtRef.current) {
      hasDealtRef.current = true;
      startDealingAnimation();
    }
  }, [game]);

  return (
    <div className="w-full mt-4 flex items-center justify-center">
      <div className="relative max-w-[800px] w-full h-[600px] bg-[#00a000] border-4 border-white rounded-3xl shadow-[0_0_10px_rgba(0,0,0,0.8)]">
        {/* CENTER */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 flex">
            {tableCards.map((card, i) => (
              <img
                key={i}
                src="../public/cards/back.svg"
                className="w-14 h-20 -ml-10 rounded-xl "
              />
            ))}
          </div>
        </div>

        {isDealing && (
          <div className="absolute inset-0 pointer-events-none">
            {dealtCards.map((card) => {
              const target = dealTargets[card.playerIndex];

              return (
                <div
                  key={card.id}
                  className="absolute w-10 h-14 bg-white rounded shadow-md"
                  style={{
                    top: "50%",
                    left: "50%",
                    transform: `translate(-60%, -50%)`,
                    animation: `dealCard 0.5s ease forwards`,
                    animationDelay: `${card.delay}ms`,
                    ["--tx" as any]: `${target.x}px`,
                    ["--ty" as any]: `${target.y}px`,
                  }}
                />
              );
            })}
          </div>
        )}

        <div className="absolute bottom-16 left-[48%] -translate-x-1/2 flex">
          {myCards.map((card: string, i: number) => {
            const isSelected = selectedCards.includes(i);

            return (
              <img
                key={i}
                src={getCardImage(card)}
                onClick={() => toggleCardSelection(i)}
                className={`w-16 h-24 rounded-lg shadow-sm cursor-pointer transition-all duration-200 
        ${isSelected ? "-translate-y-10 scale-110" : "hover:-translate-y-6"}`}
                style={{
                  marginLeft: "-45px",
                  zIndex: isSelected ? 100 : i,
                }}
              />
            );
          })}

          <button
            onClick={handlePlayCards}
            className="absolute -bottom-15 left-0 cursor-pointer -translate-x-1/2 bg-gray-300 px-4 py-2 rounded z-9999999"
          >
            Play Cards
          </button>
        </div>

        {sortedPlayers.map((player, index) => {
          // skip yourself
          if (index === 0) return null;

          const pos = positions[index];
          console.log("Rendering player at position:", pos);

          return (
            <div key={player.id} className={`absolute  ${pos} flex `}>
              {Array.from({ length: player.hand.length }).map((_, i) => (
                <img
                  key={i}
                  src="/cards/back.svg"
                  className="w-10 h-14 rounded shadow left-[-20px]"
                  style={{
                    // transform: `rotate(${angle}deg) translateY(${Math.abs(angle) * 2}px)`,
                    marginLeft: "-25px",
                    zIndex: "999999",
                  }}
                />
              ))}
            </div>
          );
        })}

        {/* PLAYERS */}
        {sortedPlayers.map((player, index) => (
          <div key={player.id} className={`absolute ${avatarPositions[index]}`}>
            <img src={player.avatar} className="w-14 h-14 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
export default Playground;

const getCardImage = (card: string) => {
  return `../public/cards/${card}.svg`;
};
