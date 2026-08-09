import { Link } from "react-router-dom";
import style from "./AppLogo.module.scss";
import Images from "../../../assets/images";

export default function AppLogo() {
  return (
    <div className={style["app-logo"]}>
      <Link to={"/"} className={style["logo-brand"]}>
        <img src={Images.logo} alt="F8" />
        <h1>Học lập trình để đi làm</h1>
      </Link>
    </div>
  );
}
