import { useLocation } from "react-router-dom";
import { Header, Footer } from "../components";
import { styles } from "./styles";

export const MainLayout = ({ children }) => {
  const location = useLocation();

  const pagesToNotShowingHeaderAndFooter = ["/", "/onboarding"];
  const isShowingHeaderAndFooter = pagesToNotShowingHeaderAndFooter.includes(
    location.pathname
  );

  return (
    <>
      {!isShowingHeaderAndFooter && <Header />}
      <main className={styles.main}>{children}</main>
      {!isShowingHeaderAndFooter && <Footer />}
    </>
  );
};
