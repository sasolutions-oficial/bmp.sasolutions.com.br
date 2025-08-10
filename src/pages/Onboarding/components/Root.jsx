import { styles } from "./styles";

export const Root = ({ children, onSubmit }) => {
  return (
    <form className={styles.root} onSubmit={onSubmit}>
      {children}
    </form>
  );
};
