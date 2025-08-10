/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef } from "react";
import { styles } from "./styles";

export const Modal = ({ children, isVisible, onHide }) => {
  const ref = useRef(null);

  const onClickOutside = (event) => {
    if (ref.current && !ref.current.contains(event.target)) {
      onHide();
    }
  };

  useEffect(() => {
    if (isVisible) {
      // workaround para corrigir bug de modal abrindo e fechando em seguida
      const timer = setTimeout(() => {
        document.addEventListener("click", onClickOutside);
      }, 0);

      return () => {
        clearTimeout(timer);
        document.removeEventListener("click", onClickOutside);
      };
    }
  }, [isVisible, onClickOutside]);

  return (
    <>
      {isVisible ? (
        <div className={styles.overlay}>
          <div ref={ref} className={styles.context}>
            {children}
          </div>
        </div>
      ) : null}
    </>
  );
};
