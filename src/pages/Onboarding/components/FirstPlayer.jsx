import { InputText } from "../../../components";

export const FirstPlayer = ({ value, onFirstPlayerChange, errorMessage }) => {
  return (
    <InputText
      label="Nome do primeiro jogador"
      name="firstPlayer"
      value={value}
      onChange={onFirstPlayerChange}
      placeholder="Informe seu nome"
      helperText="Este jogador usará a peça X"
      errorMessage={errorMessage}
    />
  );
};
