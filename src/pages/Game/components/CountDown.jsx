import { styles } from "./styles";

export const CounterDown = ({ playerName, timeLeft }) => {
  return (
    <div className={styles.counterDown.container}>
      <strong className={styles.counterDown.name}>{playerName}</strong>
      <p className={styles.counterDown.message}>seu turno termina em</p>
      <p
        className={`${styles.counterDown.timer} ${
          timeLeft < 3 ? "text-red-500" : "text-green-500"
        }`}
      >
        {timeLeft} s
      </p>
    </div>
  );
};
