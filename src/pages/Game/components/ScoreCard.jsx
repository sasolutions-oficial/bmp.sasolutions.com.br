import user from "/user.png";
import { playerDict } from "../../../constants";
import { capitalize } from "../../../helpers";
import { styles } from "./styles";
import { useColors } from "../../../hooks";

export const ScoreCard = ({ playerName, playerType, victories }) => {
  const { getPieceColor, getCellColorByPiece } = useColors();

  return (
    <div
      className={`${styles.scoreCard.container} !bg-[${getCellColorByPiece(
        playerType
      )}]`}
    >
      <div className={styles.scoreCard.nameContainer}>
        <img
          src={user}
          alt="user-icon"
          width={56}
          className={styles.scoreCard.icon}
        />
        <div
          className={`${styles.scoreCard.name} text-[${getPieceColor(
            playerType
          )}]`}
        >
          <strong>{playerName}</strong>
          <p>
            {capitalize(playerType)} ({playerDict[playerType]})
          </p>
        </div>
      </div>
      <div>
        <p className={styles.scoreCard.message}>Vitórias</p>
        <h2
          className={`${styles.scoreCard.victories} text-[${getPieceColor(
            playerType
          )}]`}
        >
          {victories}
        </h2>
      </div>
    </div>
  );
};
