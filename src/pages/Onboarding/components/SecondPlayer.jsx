import { InputText } from "../../../components";

export const SecondPlayer = ({ value, onSecondPlayerChange, errorMessage }) => {
  return (
    <InputText
      label="Nome do segundo jogador"
      name="secondPlayer"
      value={value}
      onChange={onSecondPlayerChange}
      placeholder="Informe seu nome"
      helperText="Este jogador usará a peça O"
      errorMessage={errorMessage}
    />
  );
};
