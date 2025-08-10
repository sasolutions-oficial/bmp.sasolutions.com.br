import { Modal } from "../../../components/Modal";
import { Board } from "./Board";
import { styles } from "./styles";

export const DrawModal = ({
  isVisible,
  onHide,
  disabled,
  onPlayerFinishRound,
}) => {
  return (
    <Modal isVisible={isVisible} onHide={onHide}>
      <div className={styles.drawModal.content}>
        <h2 className={styles.drawModal.h2}>Empate</h2>
        <Board
          disabledCell={disabled}
          onPlayerFinishRound={onPlayerFinishRound}
          className="!bg-inherit"
        />
        <p className={styles.drawModal.message}>Ninguém venceu</p>
      </div>
    </Modal>
  );
};
