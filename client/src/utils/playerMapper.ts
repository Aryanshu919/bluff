export function  getPlayerImage(player: string): string {
  const rankMap: Record<string, string> = {
    A: "ace",
    K: "king",
    Q: "queen",
    J: "jack",
    "10": "10",
    "9": "9",
    "8": "8",
    "7": "7",
    "6": "6",
    "5": "5",
    "4": "4",
    "3": "3",
    "2": "2",
  };

  const suitMap: Record<string, string> = {
    H: "hearts",
    D: "diamonds",
    C: "clubs",
    S: "spades",
  };

  const rank = card.slice(0, -1);
  const suit = card.slice(-1);

  return `/cards/${rankMap[rank]}_of_${suitMap[suit]}.svg`;
}