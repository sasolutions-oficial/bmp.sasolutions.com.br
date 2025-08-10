import { onlyLettersAndSpaceRegex } from "../constants";

export const validateName = (value) => {
  const clearValue = String(value).trim();
  if (!clearValue) {
    return "Campo obrigatório.";
  }
  if (clearValue.length < 3) {
    return "Campo deve ter, pelo menos, 3 caracteres.";
  }
  if (!onlyLettersAndSpaceRegex.test(clearValue)) {
    return "Campo deve conter somente letras, com e sem acentuação, e espaços.";
  }
  return "";
};
