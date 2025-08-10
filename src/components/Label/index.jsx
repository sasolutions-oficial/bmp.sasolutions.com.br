import { styles } from "./styles";

export const Label = ({ name, label, children }) => {
  return (
    <label htmlFor={name} className={styles.label}>
      <p className={styles.text}>{label}</p>
      {children}
    </label>
  );
};
