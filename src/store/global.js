import { createStore } from "./store";

export const { StoreProvider, useStore } = createStore(
  {
    timePerRound: 5,
    nameOfPlayerOne: "",
    nameOfPlayerTwo: "",
    pieceOfPlayerOne: "",
    pieceOfPlayerTwo: "",
    pieceColorPlayerOne: "#3b82f6",
    pieceColorPlayerTwo: "#ef4444",
    selectedCellPlayerOne: "#93c5fd",
    selectedCellPlayerTwo: "#fca5a5",
    boardColor: "#ffffff",
    backgroundColor: "#ffffff",
    roundStarted: false,
    turnFinished: false,
    playerToStartGame: null,
    currentPlayer: null,
    currentTurn: [],
    history: [],
    roundWinner: "",
    pieceWinner: "",
    champion: null,
    maxRoundsPerTurn: 11,
    isVisibleConfig: false,
  },
  {
    storageKey: "tic_tac_toe",
  }
);
