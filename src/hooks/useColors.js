import { useStore } from "../store/global";

export const useColors = () => {
  const {
    pieceOfPlayerOne,
    pieceColorPlayerOne,
    pieceColorPlayerTwo,
    currentTurn,
    selectedCellPlayerOne,
    selectedCellPlayerTwo,
  } = useStore((state) => state);

  const getPieceColor = (piece) => {
    if (piece === pieceOfPlayerOne) return pieceColorPlayerOne;
    return pieceColorPlayerTwo;
  };
  const getCellColor = (index, piece) => {
    if (currentTurn?.find((round) => round.position === index)) {
      if (piece === pieceOfPlayerOne) return selectedCellPlayerOne;
      return selectedCellPlayerTwo;
    }
  };
  const getCellColorByPiece = (piece) => {
    if (pieceOfPlayerOne === piece) return selectedCellPlayerOne;
    return selectedCellPlayerTwo;
  };

  return { getPieceColor, getCellColor, getCellColorByPiece };
};
