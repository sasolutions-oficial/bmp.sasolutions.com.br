import { styles } from "./styles";

export const HelperText = ({ text }) => {
  return <>{text && <span className={styles.helperText}>{text}</span>}</>;
};
