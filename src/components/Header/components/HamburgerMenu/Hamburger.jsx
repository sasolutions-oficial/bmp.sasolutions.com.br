import { styles } from "./styles";

export const Hamburger = ({ checkboxRef, buttonRef }) => {
  return (
    <>
      <input
        ref={checkboxRef}
        type="checkbox"
        id="menu-toggle"
        className={styles.hiddenInput}
      />
      <label
        ref={buttonRef}
        htmlFor="menu-toggle"
        className={styles.hamburger.container}
      >
        <div
          className={`${styles.hamburger.content} ${styles.hamburger.line1}`}
        ></div>
        <div
          className={`${styles.hamburger.content} ${styles.hamburger.line2}`}
        ></div>
        <div
          className={`${styles.hamburger.content} ${styles.hamburger.line3}`}
        ></div>
      </label>
    </>
  );
};
