import { answerSheet } from "../constants";

export const verifyAnswerSheet = (playerPositions) => {
  return answerSheet.some((answers) =>
    answers.every((answer) => playerPositions.includes(answer))
  );
};
