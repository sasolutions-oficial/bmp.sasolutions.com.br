import { Modal } from "../../../components/Modal";
import { useStore } from "../../../store/global";
import { Board } from "./Board";
import { styles } from "./styles";

export const VictoryModal = ({
  isVisible,
  onHide,
  disabled,
  onPlayerFinishRound,
}) => {
  const { roundWinner } = useStore((state) => state);
  return (
    <Modal isVisible={isVisible} onHide={onHide}>
      <div className={styles.victoryModal.content}>
        <h2 className={styles.victoryModal.h2}>Vitória</h2>
        <Board
          disabledCell={disabled}
          onPlayerFinishRound={onPlayerFinishRound}
          className="!bg-inherit"
        />
        <p className={styles.victoryModal.winner}>{roundWinner}</p>
        <p className={styles.victoryModal.message}>Venceu</p>
      </div>
    </Modal>
  );
};
