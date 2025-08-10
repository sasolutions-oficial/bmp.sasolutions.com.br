import { Modal } from "../../../components/Modal";
import { useStore } from "../../../store/global";
import { styles } from "./styles";

export const ChampionModal = ({ isVisible, onHide }) => {
  const { champion } = useStore((state) => state);
  return (
    <Modal isVisible={isVisible} onHide={onHide}>
      <div className={styles.championModal.content}>
        <h2 className={styles.championModal.h2}>
          {champion?.piece === "draw" ? "Que pena!" : "Parabéns!"}
        </h2>
        {champion?.piece !== "draw" && (
          <p className={styles.championModal.name}>{champion?.name}</p>
        )}
        <p className={styles.championModal.result}>
          {champion?.piece === "draw"
            ? "Ninguém foi campeão do jogo"
            : "Você foi o campeão do jogo"}
        </p>
      </div>
    </Modal>
  );
};
