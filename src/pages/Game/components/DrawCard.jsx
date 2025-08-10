import { styles } from "./styles";
import vs from "/vs.png";

export const DrawCard = ({ draws }) => {
  return (
    <div className={styles.drawCard.container}>
      <img src={vs} alt="vs-icon" width={56} />
      <div>
        <p className={styles.drawCard.text}>Empates</p>
        <h2 className={styles.drawCard.draws}>{draws}</h2>
      </div>
    </div>
  );
};
