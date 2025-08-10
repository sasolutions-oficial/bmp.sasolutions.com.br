import { Cell } from "../../../components";
import { emptyRowArray } from "../../../constants";
import { useStore } from "../../../store/global";
import { useColors } from "../../../hooks";
import { styles } from "./styles";

export const Board = ({
  onPlayerFinishRound,
  disabledCell,
  className = "",
}) => {
  const { currentTurn, boardColor } = useStore((state) => state);
  const { getCellColor, getPieceColor } = useColors();
  const getPlayer = (index) =>
    currentTurn?.find((round) => Number(round.position) === Number(index));

  return (
    <section
      className={`${styles.board.container} bg-[${boardColor}] ${className}`}
    >
      <div className={styles.board.cellContainer}>
        {emptyRowArray.map((_, index) => (
          <Cell
            onClick={() => {
              onPlayerFinishRound(index);
            }}
            player={getPlayer(index)?.piece}
            key={`${getPlayer(index)?.piece}-${index}`}
            disabled={disabledCell}
            pieceColor={getPieceColor(getPlayer(index)?.piece)}
            selectedCellColor={getCellColor(index, getPlayer(index)?.piece)}
          />
        ))}
      </div>
      <div className={styles.board.cellContainer}>
        {emptyRowArray.map((_, index) => (
          <Cell
            onClick={() => {
              onPlayerFinishRound(index + 3);
            }}
            player={getPlayer(index + 3)?.piece}
            key={`${getPlayer(index + 3)?.piece}-${index + 3}`}
            disabled={disabledCell}
            pieceColor={getPieceColor(getPlayer(index + 3)?.piece)}
            selectedCellColor={getCellColor(
              index + 3,
              getPlayer(index + 3)?.piece
            )}
          />
        ))}
      </div>
      <div className={styles.board.cellContainer}>
        {emptyRowArray.map((_, index) => (
          <Cell
            onClick={() => {
              onPlayerFinishRound(index + 6);
            }}
            player={getPlayer(index + 6)?.piece}
            key={`${getPlayer(index + 6)?.piece}-${index + 6}`}
            disabled={disabledCell}
            pieceColor={getPieceColor(getPlayer(index + 6)?.piece)}
            selectedCellColor={getCellColor(
              index + 6,
              getPlayer(index + 6)?.piece
            )}
          />
        ))}
      </div>
    </section>
  );
};
