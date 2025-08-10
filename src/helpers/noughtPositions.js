import { playerType } from "../constants";

export const noughtPositions = (currentTurn) =>
  currentTurn
    ?.filter((round) => round.piece === playerType.NOUGHT)
    ?.map((round) => round.position);
