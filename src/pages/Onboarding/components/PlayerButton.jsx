import { playerDict } from "../../../constants";
import { capitalize } from "../../../helpers";
import { styles } from "./styles";

export const PlayerButton = ({
  playerType,
  playerName,
  selectedPiece,
  onSelectedPlayer,
  disabled,
}) => {
  return (
    <button
      className={`${styles.playerButton.base} ${
        selectedPiece === playerType ? styles.playerButton.selectedPiece : ""
      }`}
      onClick={onSelectedPlayer}
      type="button"
      disabled={disabled}
    >
      {capitalize(playerType)} ({playerDict[playerType]}){" "}
      {playerName && `- ${playerName}`}
    </button>
  );
};
