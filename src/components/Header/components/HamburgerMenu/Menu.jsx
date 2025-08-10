import { Link } from "react-router-dom";
import { styles } from "./styles";

export const Menu = ({ menuRef }) => {
  return (
    <nav ref={menuRef} className={styles.menu}>
      <ul className={styles.list}>
        <li>
          <Link to="/config" className={styles.itemList}>
            Config
          </Link>
        </li>
        <li>
          <Link to="/game" className={styles.itemList}>
            Jogar
          </Link>
        </li>
      </ul>
    </nav>
  );
};
