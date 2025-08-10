import { styles } from "./styles";

export const Headline = () => {
  return (
    <div>
      <h1 className={styles.headline.display}>Tic Tac Toe - BMP</h1>
      <p className={styles.headline.description}>
        Seja bem-vindo (a) ao Tic Tac Toe! Defina os jogadores e quem iniciará o
        jogo.
      </p>
    </div>
  );
};
