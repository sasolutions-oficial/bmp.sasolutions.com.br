import { Button } from "../../components";
import { styles } from "./styles";
import { useController } from "./useController";

export const NotFound = () => {
  const { onBack } = useController();
  return (
    <div className={styles.container}>
      <h1 className={styles.h1}>404</h1>
      <p className={styles.text}>Página inexistente</p>
      <div className={styles.button}>
        <Button text="Voltar" variant="secondary" onClick={onBack} />
      </div>
    </div>
  );
};
