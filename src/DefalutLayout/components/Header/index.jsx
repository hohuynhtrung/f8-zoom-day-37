import style from "./Header.module.scss";
import AppLogo from "../AppLogo";
import SearchForm from "../SearchForm";
import MyCourses from "../MyCourses";
import Notification from "../Notification";
import UserMenu from "../UserMenu";

export default function Header() {
  return (
    <header className={style["header-container"]}>
      <div className={style["header-left"]}>
        <AppLogo />
      </div>
      <div className={style["header-center"]}>
        <SearchForm />
      </div>
      <div className={style["header-right"]}>
        <MyCourses />
        <Notification />
        <UserMenu />
      </div>
    </header>
  );
}
