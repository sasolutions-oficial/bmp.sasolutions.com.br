import { playerType } from "../../constants";
import { Game as GamesComp } from "./components";
import { useController } from "./useController";
import { styles } from "./styles";

export const Game = () => {
  const {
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
    getScoreData,
    isVisibleDrawModal,
    onDrawModalHidden,
    isVisibleChampionModal,
    onChampionModalHidden,
    backgroundColor,
    isVisibleConfig,
  } = useController();

  return (
    <div className={`${styles.root} bg-[${backgroundColor}]`}>
      <GamesComp.ScoreContainer>
        <GamesComp.ScoreCard
          playerName={nameOfPlayerOne}
          playerType={playerType.CROSS}
          victories={getScoreData()?.cross}
        />
        <GamesComp.DrawCard draws={getScoreData()?.draw} />
        <GamesComp.ScoreCard
          playerName={nameOfPlayerTwo}
          playerType={playerType.NOUGHT}
          victories={getScoreData().nought}
        />
      </GamesComp.ScoreContainer>
      <GamesComp.CounterDownContainer>
        <GamesComp.CounterDown
          playerName={currentPlayer?.name}
          timeLeft={timeLeft}
        />
      </GamesComp.CounterDownContainer>
      <GamesComp.Board
        disabledCell={disabledCell()}
        onPlayerFinishRound={onPlayerFinishRound}
      />
      <GamesComp.ButtonActions start={start} reset={reset} />

      <GamesComp.VictoryModal
        isVisible={isVisibleVictoryModal}
        onHide={() => {
          onVictoryModalHidden();
          set({
            currentTurn: [],
          });
          reset();
        }}
        disabled={disabledCell()}
        onPlayerFinishRound={onPlayerFinishRound}
      />
      <GamesComp.DrawModal
        isVisible={isVisibleDrawModal}
        onHide={() => {
          onDrawModalHidden();
          set({
            currentTurn: [],
          });
          reset();
        }}
        disabled={disabledCell()}
        onPlayerFinishRound={onPlayerFinishRound}
      />
      <GamesComp.ChampionModal
        isVisible={isVisibleChampionModal}
        onHide={() => {
          set({
            roundStarted: false,
            turnFinished: false,
            currentPlayer: playerToStartGame,
            currentTurn: [],
            history: [],
            roundWinner: "",
            champion: null,
          });
          reset();
          onChampionModalHidden();
        }}
      />
      <GamesComp.ConfigModal
        isVisible={isVisibleConfig}
        onHide={() => set({ isVisibleConfig: false })}
      />
    </div>
  );
};
