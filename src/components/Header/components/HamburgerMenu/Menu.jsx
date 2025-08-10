import { Link } from "react-router-dom";
import { styles } from "./styles";
import { useStore } from "../../../../store/global";

export const Menu = ({ menuRef }) => {
  const { set } = useStore((state) => state);
  return (
    <nav ref={menuRef} className={styles.menu}>
      <ul className={styles.list}>
        <li>
          <Link
            className={styles.itemList}
            onClick={() => set({ isVisibleConfig: true })}
          >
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
