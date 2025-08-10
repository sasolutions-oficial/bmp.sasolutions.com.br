import { Header as HeaderComp } from "./components";

export const Header = () => {
  return (
    <HeaderComp.Root>
      <HeaderComp.Logo />
      <HeaderComp.HamburgerMenu />
    </HeaderComp.Root>
  );
};
