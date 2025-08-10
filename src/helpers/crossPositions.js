import { playerType } from "../constants";

export const crossPositions = (currentTurn) =>
  currentTurn
    ?.filter((round) => round.piece === playerType.CROSS)
    ?.map((round) => round.position);
