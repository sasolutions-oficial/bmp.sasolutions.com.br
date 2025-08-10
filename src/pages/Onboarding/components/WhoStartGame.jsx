import { ErrorMessage } from "../../../components";
import { styles } from "./styles";

export const WhoStartGame = ({ children, isSubmitted, selectedPlayer }) => {
  return (
    <div>
      <p className={styles.whoStartGame.display}>Quem começa o jogo?</p>
      <div className={styles.whoStartGame.children}>{children}</div>
      {isSubmitted && !selectedPlayer && (
        <ErrorMessage errorMessage="Escolha quem iniciará o jogo" />
      )}
    </div>
  );
};
