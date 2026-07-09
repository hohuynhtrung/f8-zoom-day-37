import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import style from "./DefaultLayout.module.scss";
import Navigation from "./components/Navigation";
export default function DefaultLayout() {
  return (
    <div className={style["wrapper"]}>
      <Header />
      <main className={style["container"]}>
        <Navigation />
        <div className={style["content-layout"]}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
