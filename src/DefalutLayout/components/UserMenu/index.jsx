import { useEffect, useRef, useState } from "react";
import style from "./UserMenu.module.scss";
import Images from "../../../assets/images";

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={style["user-container"]} ref={dropdownRef}>
      <span className={style["avatar-btn"]} onClick={() => setIsOpen(!isOpen)}>
        <img src={Images.imgUser} className={style["user-avatar"]} />
      </span>

      {isOpen && (
        <div className={style["user-dropdown"]}>
          <div className={style["user-info-section"]}>
            <div className={style["info-avatar-wrap"]}>
              <img
                src={Images.imgUser}
                className={style["info-avatar"]}
                alt="Avatar"
              />
            </div>
            <div className={style["info-text"]}>
              <span className={style["user-name"]}>Trung Huỳnh</span>
              <span className={style["user-username"]}>@huynhtrung1</span>
            </div>
          </div>

          <hr className={style["divider"]} />

          <ul className={style["menu-list"]}>
            <li className={style["menu-item"]}>Trang cá nhân</li>
          </ul>

          <hr className={style["divider"]} />

          <ul className={style["menu-list"]}>
            <li className={style["menu-item"]}>Bài tập của tôi</li>
          </ul>

          <hr className={style["divider"]} />

          <ul className={style["menu-list"]}>
            <li className={style["menu-item"]}>Viết blog</li>
            <li className={style["menu-item"]}>Bài viết của tôi</li>
            <li className={style["menu-item"]}>Bài viết đã lưu</li>
          </ul>

          <hr className={style["divider"]} />

          <ul className={style["menu-list"]}>
            <li className={style["menu-item"]}>Cài đặt</li>
            <li className={style["menu-item"]}>Đăng xuất</li>
          </ul>
        </div>
      )}
    </div>
  );
}
