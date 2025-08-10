import { useCountDown } from "../../hooks";
import {
  verifyAnswerSheet,
  crossPositions,
  noughtPositions,
  getMissingPositions,
  getRandomPositionOfGetMissingPositions,
} from "../../helpers";
import { useStore } from "../../store/global";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGameStates } from "./states";

export const useController = () => {
  const {
    timePerRound,
    currentTurn,
    nameOfPlayerOne,
    nameOfPlayerTwo,
    pieceOfPlayerOne,
    pieceOfPlayerTwo,
    playerToStartGame,
    currentPlayer,
    roundStarted,
    turnFinished,
    set,
    history,
    maxRoundsPerTurn,
    backgroundColor,
    isVisibleConfig,
  } = useStore((state) => state);
  const navigate = useNavigate();
  const { start, timeLeft, reset, isFinish, pause } =
    useCountDown(timePerRound);
  const {
    isVisibleChampionModal,
    isVisibleDrawModal,
    isVisibleVictoryModal,
    onChampionModalHidden,
    onChampionModalVisible,
    onDrawModalHidden,
    onDrawModalVisible,
    onVictoryModalHidden,
    onVictoryModalVisible,
  } = useGameStates();

  const disabledCell = (index) => {
    const isClicked = currentTurn.find((el) => el.position === index);
    if (isClicked) return true;
    if (!roundStarted) return true;
  };

  let tempTurnFinished = false;
  const allMissingData = [
    nameOfPlayerOne,
    nameOfPlayerTwo,
    pieceOfPlayerOne,
    pieceOfPlayerTwo,
  ].every((item) => !item);
  const randomPosition = getRandomPositionOfGetMissingPositions(
    getMissingPositions(currentTurn)
  );

  const drawTurn = (currentTurn) => {
    if (currentTurn?.length === 9) {
      set({
        roundWinner: "draw",
        pieceWinner: "draw",
        roundStarted: false,
        turnFinished: true,
        history: [
          ...history,
          { currentTurn, roundWinner: "draw", pieceWinner: "draw" },
        ],
      });
      tempTurnFinished = true;
      pause();
      onDrawModalVisible();
      return;
    }
  };
  const victoryTurn = (currentTurn) => {
    if (currentTurn?.length === maxRoundsPerTurn) return;

    if (currentTurn?.length > 4) {
      const cross = verifyAnswerSheet(crossPositions(currentTurn));
      const nought = verifyAnswerSheet(noughtPositions(currentTurn));

      if (cross || nought) {
        const lastMove = currentTurn[currentTurn?.length - 1];
        const roundWinner = lastMove?.name;
        const pieceWinner = lastMove?.piece;
        set({
          roundWinner,
          pieceWinner,
          roundStarted: false,
          turnFinished: true,
          history: [...history, { currentTurn, roundWinner, pieceWinner }],
        });
        tempTurnFinished = true;

        pause();
        onVictoryModalVisible();
        return;
      }
    }
  };
  const getScoreData = () => {
    return history.reduce(
      (acc, { pieceWinner }) => {
        if (!pieceWinner) return acc;
        if (pieceWinner === "draw") acc.draw++;
        else if (pieceWinner === "cross") acc.cross++;
        else if (pieceWinner === "nought") acc.nought++;

        return acc;
      },
      { draw: 0, cross: 0, nought: 0 }
    );
  };
  const scoreData = getScoreData();

  const onPlayerFinishRound = (index) => {
    set({
      currentTurn: [
        ...currentTurn,
        {
          position: index,
          piece: currentPlayer?.piece,
          name: currentPlayer?.name,
        },
      ],
    });

    const tempCurrentTurn = [
      ...currentTurn,
      {
        position: index,
        piece: currentPlayer?.piece,
        name: currentPlayer?.name,
      },
    ];

    victoryTurn(tempCurrentTurn);

    if (tempTurnFinished) return;

    drawTurn(tempCurrentTurn);

    if (tempTurnFinished) return;

    set({
      currentPlayer: {
        name:
          currentPlayer?.name === nameOfPlayerOne
            ? nameOfPlayerTwo
            : nameOfPlayerOne,
        piece:
          currentPlayer?.piece === pieceOfPlayerOne
            ? pieceOfPlayerTwo
            : pieceOfPlayerOne,
      },
    });

    reset();
    start();
  };

  useEffect(() => {
    if (turnFinished) return;
    if (!randomPosition || randomPosition.length === 0) {
      reset();
      return;
    }
    if (isFinish) {
      onPlayerFinishRound(randomPosition);
    }
  }, [isFinish, turnFinished]);

  useEffect(() => {
    set({
      currentPlayer: playerToStartGame,
    });
  }, []);

  useEffect(() => {
    const onChampion = (piece, name) => {
      onVictoryModalHidden();
      onDrawModalHidden();
      set({
        champion: { name, piece },
      });
      onChampionModalVisible();
    };
    const pieces = ["draw", "cross", "nought"];

    for (const piece of pieces) {
      if (scoreData[piece] === maxRoundsPerTurn) {
        let name = piece;
        if (piece !== "draw") {
          name = pieceOfPlayerOne === piece ? nameOfPlayerOne : nameOfPlayerTwo;
        }
        onChampion(piece, name);
        return;
      }
    }
  }, [scoreData.draw, scoreData.cross, scoreData.nought]);

  useEffect(() => {
    if (allMissingData) {
      navigate("/", {
        replace: true,
      });
    }
  }, []);

  useEffect(() => {
    reset();
  }, [timePerRound]);

  return {
    onPlayerFinishRound,
    start,
    timeLeft,
    nameOfPlayerOne,
    nameOfPlayerTwo,
    playerToStartGame,
    set,
    disabledCell,
    currentPlayer,
    reset,
    isVisibleVictoryModal,
    onVictoryModalHidden,
    currentTurn,
    getScoreData,
    isVisibleDrawModal,
    onDrawModalHidden,
    isVisibleChampionModal,
    onChampionModalHidden,
    backgroundColor,
    isVisibleConfig,
  };
};
