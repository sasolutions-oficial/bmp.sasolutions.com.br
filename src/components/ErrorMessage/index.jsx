import { styles } from "./styles";

export const ErrorMessage = ({ errorMessage = " " }) => {
  return (
    <>{errorMessage && <span className={styles.text}>{errorMessage}</span>}</>
  );
};
