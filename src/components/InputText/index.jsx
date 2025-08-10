import { InputText as InputTextComp } from "./components";
import { styles } from "./styles";

export const InputText = ({
  label,
  name,
  placeholder,
  value,
  onChange,
  helperText,
  errorMessage,
}) => {
  return (
    <div className={styles.container}>
      <InputTextComp.Label name={name} label={label}>
        <InputTextComp.Input
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
        />
      </InputTextComp.Label>
      <InputTextComp.HelperText text={helperText} />
      <InputTextComp.ErrorMessage errorMessage={errorMessage} />
    </div>
  );
};
