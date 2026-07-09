import { Link, useLocation } from "react-router-dom";
import style from "./Navigation.module.scss";

export default function Navigation() {
  const location = useLocation();

  return (
    <div className={style["sidebar-nav"]}>
      <Link
        to="/"
        className={`${style["nav-item"]} ${location.pathname === "/" ? style["active"] : ""}`}
      >
        Trang chủ
      </Link>
      <Link
        to="/profile"
        className={`${style["nav-item"]} ${location.pathname === "/profile" ? style["active"] : ""}`}
      >
        Profile
      </Link>
      <Link
        to="/modal-demo"
        className={`${style["nav-item"]} ${location.pathname === "/modal-demo" ? style["active"] : ""}`}
      >
        Modal Demo
      </Link>
      <Link
        to="/scroll-demo"
        className={`${style["nav-item"]} ${location.pathname === "/scroll-demo" ? style["active"] : ""}`}
      >
        Go to top
      </Link>
    </div>
  );
}
