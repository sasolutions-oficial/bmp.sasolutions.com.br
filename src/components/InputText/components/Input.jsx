import user from "/user.png";
import { styles } from "./styles";

export const Input = ({ name, placeholder, value, onChange, ...rest }) => {
  return (
    <div className={styles.input.container}>
      <img src={user} alt="user-icon" width={24} />
      <input
        name={name}
        id={name}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={styles.input.input}
        {...rest}
      />
    </div>
  );
};
