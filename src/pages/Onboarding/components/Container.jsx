import { styles } from "./styles";

export const Container = ({ children }) => {
  return <div className={styles.container}>{children}</div>;
};
