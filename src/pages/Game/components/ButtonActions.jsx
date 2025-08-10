import { Button } from "../../../components";
import { useStore } from "../../../store/global";
import { styles } from "./styles";

export const ButtonActions = ({ start, reset }) => {
  const { playerToStartGame, roundStarted, set } = useStore();
  return (
    <section className={styles.buttonActions.container}>
      <Button
        text="Iniciar jogo"
        onClick={() => {
          set({
            roundStarted: true,
            turnFinished: false,
            currentPlayer: playerToStartGame,
            currentTurn: [],
            roundWinner: "",
          });
          start();
        }}
        disabled={roundStarted}
      />
      <Button
        variant="secondary"
        text="Reiniciar rodada"
        onClick={() => {
          set({
            roundStarted: true,
            turnFinished: false,
            currentPlayer: playerToStartGame,
            currentTurn: [],
            roundWinner: "",
          });
          reset();
          start();
        }}
        disabled={!roundStarted}
      />
      <Button
        variant="tertiary"
        text="Zerar placar"
        onClick={() => {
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
        }}
      />
    </section>
  );
};
