import { styles } from "./styles";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <div className={styles.container}>
      <p>@{currentYear} BMP. Todos os direitos reservados</p>
    </div>
  );
};
