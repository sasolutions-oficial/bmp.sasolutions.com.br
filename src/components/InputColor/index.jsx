import { Label } from "../Label";

export const InputColor = ({ name, label, value, onChange }) => {
  return (
    <Label name={name} label={label}>
      <input type="color" value={value} onChange={onChange} />
    </Label>
  );
};
