import { Label } from "../Label";

export const InputColor = ({ name, label, value, onChange, ...rest }) => {
  return (
    <Label name={name} label={label}>
      <input type="color" value={value} onChange={onChange} {...rest} />
    </Label>
  );
};
