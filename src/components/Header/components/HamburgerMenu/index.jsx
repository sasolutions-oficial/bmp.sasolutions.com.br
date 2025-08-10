import { useEffect, useRef } from "react";
import { Hamburger } from "./Hamburger";
import { Menu } from "./Menu";
import { Root } from "./Root";

export const HamburgerMenu = () => {
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const checkboxRef = useRef(null);

  const onClickOutside = (event) => {
    if (
      !menuRef?.current?.contains(event.target) &&
      !buttonRef?.current?.contains(event.target) &&
      !checkboxRef?.current?.contains(event.target)
    ) {
      checkboxRef.current.checked = false;
    }
  };

  useEffect(() => {
    document.addEventListener("click", onClickOutside);
    return () => {
      document.removeEventListener("click", onClickOutside);
    };
  }, []);

  return (
    <Root>
      <Hamburger checkboxRef={checkboxRef} buttonRef={buttonRef} />
      <Menu menuRef={menuRef} />
    </Root>
  );
};
