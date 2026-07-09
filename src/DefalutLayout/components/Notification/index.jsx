import { useEffect, useRef, useState } from "react";
import style from "./Notification.module.scss";
import Icons from "../../../assets/icons";
import Images from "../../../assets/images";

const listNotify = [
  {
    id: 1,
    title: "<b>Huỳnh Trung</b> đã nhắc tới bạn trong một bình luận.",
    time: "Hôm qua",
    avatar: Images.logo,
    type: Icons.iconHeart,
    isUnread: false,
  },
  {
    id: 2,
    title: "<b>Huỳnh Trung</b> đã nhắc tới bạn trong một bình luận.",
    time: "tháng trước",
    avatar: Images.logo,
    type: Icons.iconReply,
    isUnread: true,
  },
  {
    id: 3,
    title: "<b>Huỳnh Trung</b> đã bày tỏ cảm xúc về bình luận của bạn.",
    time: "tháng trước",
    avatar: Images.logo,
    type: Icons.iconReply,
    isUnread: true,
  },
  {
    id: 4,
    title: "<b>Huỳnh Trung</b> đã nhắc tới bạn trong một bình luận.",
    time: "tháng trước",
    avatar: Images.logo,
    type: Icons.iconReply,
    isUnread: true,
  },
];

export default function Notification() {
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
    <div className={style["notify-container"]} ref={dropdownRef}>
      <span className={style["bell-btn"]} onClick={() => setIsOpen(!isOpen)}>
        <img src={Icons.iconBell} />
        <span className={style["badge"]}>3</span>
      </span>

      {isOpen && (
        <div className={style["notify-dropdown"]}>
          <div className={style["dropdown-header"]}>
            <h4>Thông báo</h4>
            <button className={style["read-btn"]}>Đánh dấu đã đọc</button>
          </div>

          <div className={style["notify-list"]}>
            {listNotify.map((item) => (
              <div
                key={item.id}
                className={`${style["notify-item"]} ${item.isUnread ? style["unread"] : ""}`}
              >
                <div className={style["avatar-block"]}>
                  <img src={item.avatar} className={style["user-avatar"]} />
                  <img src={item.type} className={style["sub-icon"]} />
                </div>
                <div className={style["notify-info"]}>
                  <p
                    className={style["notify-text"]}
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  ></p>
                  <span className={style["notify-time"]}>{item.time}</span>
                </div>
              </div>
            ))}
          </div>
          <div className={style["dropdown-footer"]}>
            <button className={style["view-all-btn"]}>
              Xem tất cả thông báo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
