export type Player = {
  id: string;
  hand: string[];
  avatar: string;
};

export type Room = {
  id: string;
  players: Player[];
  pile: string[];
  currentTurn: string;
};