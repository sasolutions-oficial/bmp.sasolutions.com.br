import { variants } from "./styles";

export const Button = ({
  type,
  text,
  variant = "primary",
  onClick,
  disabled = false,
}) => {
  const isOnClickAllowed = onClick && type !== "submit";
  return (
    <button
      type={type}
      className={variants[variant]}
      onClick={isOnClickAllowed && onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};
