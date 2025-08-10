import { Label } from "../Label";
import { ErrorMessage } from "../ErrorMessage";
import { styles } from "./styles";

export const InputNumber = ({
  name,
  label,
  step,
  min,
  max,
  value,
  onChange,
  errorMessage,
  onBlur,
  ...rest
}) => {
  return (
    <Label name={name} label={label}>
      <div className={styles.container}>
        <input
          type="number"
          step={step}
          min={min}
          max={max}
          value={value}
          onChange={onChange}
          className={styles.input}
          onBlur={onBlur}
          {...rest}
        />
      </div>
      <ErrorMessage errorMessage={errorMessage} />
    </Label>
  );
};
