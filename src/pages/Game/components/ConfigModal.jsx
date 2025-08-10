import { Modal } from "../../../components/Modal";
import { InputText, InputColor } from "../../../components";
import { useStore } from "../../../store/global";
import { useEffect } from "react";
import { validateName } from "../../../helpers";
import { InputNumber } from "../../../components/InputNumber";
import { styles } from "./styles";

export const ConfigModal = ({ isVisible, onHide }) => {
  const {
    timePerRound,
    nameOfPlayerOne,
    nameOfPlayerTwo,
    pieceColorPlayerOne,
    pieceColorPlayerTwo,
    selectedCellPlayerOne,
    selectedCellPlayerTwo,
    boardColor,
    backgroundColor,
    set,
  } = useStore((state) => state);

  useEffect(() => {
    if (timePerRound < 5) {
      set({
        timePerRound: 5,
      });
      return;
    } else if (timePerRound > 30) {
      set({
        timePerRound: 30,
      });
    }
  }, [timePerRound, set]);

  return (
    <Modal isVisible={isVisible} onHide={onHide}>
      <div className={styles.configModal.content}>
        <div>
          <h1 className={styles.configModal.h1}>Configurações</h1>
          <p className={styles.configModal.description}>
            Ajuste jogadores e aparência
          </p>
        </div>
        <div>
          <h2 className={styles.configModal.h2}>Jogadores</h2>
          <div className={styles.configModal.inputContainer.container}>
            <div className={styles.configModal.inputContainer.border}>
              <InputText
                label="Nome do primeiro jogador"
                name="nameOfPlayerOne"
                value={nameOfPlayerOne}
                onChange={(e) => {
                  const value = e.target.value;
                  set({
                    nameOfPlayerOne: value,
                  });
                }}
                placeholder="Informe seu nome"
                helperText="Este jogador usará a peça X"
                errorMessage={validateName(nameOfPlayerOne)}
              />
              <div className={styles.configModal.inputColorContainer}>
                <InputColor
                  name="pieceColorPlayerOne"
                  label="Cor da peça"
                  value={pieceColorPlayerOne}
                  onChange={(e) => set({ pieceColorPlayerOne: e.target.value })}
                />
                <InputColor
                  name="selectedCellPlayerOne"
                  label="Cor da seleção"
                  value={selectedCellPlayerOne}
                  onChange={(e) =>
                    set({ selectedCellPlayerOne: e.target.value })
                  }
                />
              </div>
            </div>
            <div className={styles.configModal.inputContainer.border}>
              <InputText
                label="Nome do segundo jogador"
                name="nameOfPlayerTwo"
                value={nameOfPlayerTwo}
                onChange={(e) => {
                  const value = e.target.value;
                  set({
                    nameOfPlayerTwo: value,
                  });
                }}
                placeholder="Informe seu nome"
                helperText="Este jogador usará a peça O"
                errorMessage={validateName(nameOfPlayerTwo)}
              />
              <div className={styles.configModal.inputColorContainer}>
                <InputColor
                  name="pieceColorPlayerTwo"
                  label="Cor da peça"
                  value={pieceColorPlayerTwo}
                  onChange={(e) => set({ pieceColorPlayerTwo: e.target.value })}
                />
                <InputColor
                  name="selectedCellPlayerTwo"
                  label="Cor da seleção"
                  value={selectedCellPlayerTwo}
                  onChange={(e) =>
                    set({ selectedCellPlayerTwo: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.configModal.appearanceContainer}>
          <div className="w-full">
            <h2 className={styles.configModal.h2}>Aparência</h2>
            <div className={styles.configModal.inputContainer.border}>
              <div className={styles.configModal.inputColorContainer}>
                <InputColor
                  name="boardColor"
                  label="Cor do tabuleiro"
                  value={boardColor}
                  onChange={(e) => set({ boardColor: e.target.value })}
                />
                <InputColor
                  name="backgroundColor"
                  label="Background"
                  value={backgroundColor}
                  onChange={(e) => set({ backgroundColor: e.target.value })}
                />
              </div>
            </div>
          </div>
          <div className="w-full">
            <h2 className={styles.configModal.h2}>Timer</h2>
            <div className={styles.configModal.inputContainer.border}>
              <InputNumber
                name="timePerRound"
                label="Segundos por jogada (Mín 5, Max 30)"
                min={5}
                max={30}
                value={timePerRound}
                onChange={(e) => {
                  const value = Number(e.target.value);
                  set({
                    timePerRound: value,
                  });
                }}
                step={1}
              />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
