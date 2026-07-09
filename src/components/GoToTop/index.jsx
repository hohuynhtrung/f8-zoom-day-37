import { useEffect, useState } from "react";
import style from "./GoToTop.module.scss";
import Icons from "../../assets/icons/";

export default function GoToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      className={`${style["goto-top"]} ${visible ? style["show"] : ""}`}
      onClick={scrollToTop}
    >
      <img
        src={Icons.iconGotoTop}
        className={style["icon-gototop"]}
        alt="Go to top"
      />
    </button>
  );
}
