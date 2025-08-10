import { styles } from "./styles";

export const Root = ({ children }) => {
  return <div className={styles.container}>{children}</div>;
};
