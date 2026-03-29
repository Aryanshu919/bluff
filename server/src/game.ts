export type Player = {
  id: string;
  hand: string[];
  avatar: string;
};

export type Move = {
  playerId: string;
  cards: string[];
  declaredRank: string;
};

export type Room = {
  id: string;
  players: Player[];
  pile: string[];
  lastMove: Move | null;
  currentTurn: string | null;
};
const avatars = [
  "/players/player1.svg",
  "/players/player2.svg",
  "/players/player3.svg",
  "/players/player4.svg",
];

export const rooms: Record<string, Room> = {};
/* 
    rooms =[
    
        "room1" : {
            id: "room1",
            players: [], 
            pile: [],
            lastMove: null,
            currentTurn: null
        },

        room2 : {
            id: "room2",
            players: [],        
            pile: [],
            lastMove: null,
            currentTurn: null
        }  ,

]

*/
export function createRoom(roomId: string) {
  rooms[roomId] = {
    id: roomId,
    players: [],
    pile: [],
    lastMove: null,
    currentTurn: null,
  };
  console.log("Room created:", rooms[roomId]);
}

export function joinRoom(roomId: string, playerId: string) {
  const room = rooms[roomId];
  if (!room) return;

  const avatar = avatars[room.players.length % avatars.length];
  if (!avatar) return;

  room.players.push({
    id: playerId,
    hand: [],
    avatar,
  });
  console.log("room before joining:", room.players);
  return room;
}

export function startGame(roomId: string) {
  const room = rooms[roomId];

  const deck = generateDeck();
  shuffle(deck);

  if (!room || room.players.length === 0) return;

  const playerCount = room.players.length;
  // distribute evenly
  deck.forEach((card, i) => {
    const playerIndex = i % playerCount;
    const player = room.players[playerIndex];
    if (player) {
      player.hand.push(card);
    }
  });

  return room;
}

export function playCards(
  roomId: string,
  playerId: string,
  cards: string[],
  declaredRank: string,
) {
  const room = rooms[roomId];
  if (!room) return;
  const player = room.players.find((p) => p.id === playerId);

  if (!player || room.currentTurn !== playerId) return;

  // ✅ NEW: validate player actually owns cards
  const hasAllCards = cards.every((card) => player.hand.includes(card));

  if (!hasAllCards) return;

  // remove cards
  player.hand = player.hand.filter((c) => !cards.includes(c));

  room.pile.push(...cards);

  room.lastMove = {
    playerId,
    cards,
    declaredRank,
  };

  const nextPlayer = room.players.find((p) => p.id !== playerId)!;
  room.currentTurn = nextPlayer.id;
}

export function callBluff(roomId: string, callerId: string) {
  const room = rooms[roomId];
  if (!room) return;
  const lastMove = room.lastMove;

  if (!lastMove) return null;

  const isBluff = lastMove.cards.some(
    (card) => !card.startsWith(lastMove.declaredRank),
  );

  let loserId: string;

  if (isBluff) {
    loserId = lastMove.playerId;
  } else {
    loserId = callerId;
  }

  const loser = room.players.find((p) => p.id === loserId)!;
  loser.hand.push(...room.pile);

  room.pile = [];
  room.lastMove = null;
  room.currentTurn = loserId;

  return { isBluff, loserId };
}

/* ----------------- CARD UTILS ----------------- */

function generateDeck() {
  const suits = ["H", "D", "C", "S"];
  const ranks = [
    "A",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
  ];

  const deck: string[] = [];

  for (const suit of suits) {
    for (const rank of ranks) {
      deck.push(`${rank}${suit}`);
    }
  }

  return deck;
}

function shuffle(deck: string[]) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j]!, deck[i]!];
  }
}
