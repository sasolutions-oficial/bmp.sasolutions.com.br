import { styles } from "./styles";

export const Root = ({ children }) => {
  return <header className={styles.root}>{children}</header>;
};
