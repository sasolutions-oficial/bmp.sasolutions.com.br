import { playerDict } from "../../constants";
import { styles } from "./styles";

export const Cell = ({
  onClick,
  player,
  disabled,
  selectedCellColor,
  pieceColor,
}) => {
  return (
    <button
      className={`${styles.button} bg-[${selectedCellColor}]`}
      onClick={onClick}
      disabled={playerDict[player] || disabled}
    >
      <p className={`${styles.text} text-[${pieceColor}]`}>
        {playerDict[player]}
      </p>
    </button>
  );
};
