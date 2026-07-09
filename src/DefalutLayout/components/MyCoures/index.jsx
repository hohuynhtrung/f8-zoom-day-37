import { useEffect, useRef, useState } from "react";
import style from "./MyCoures.module.scss";
import Images from "../../../assets/images";

const listCourses = [
  {
    id: 1,
    title: "Javascript cơ bản",
    lastLearned: "Học cách đây 23 giờ trước",
    image: Images.imgHTML,
  },
  {
    id: 2,
    title: "HTML&CSS cơ bản",
    lastLearned: "Học cách đây 23 giờ trước",
    image: Images.imgHTML,
  },
  {
    id: 3,
    title: "ReactJS cơ bản",
    lastLearned: "Học cách đây 23 giờ trước",
    image: Images.imgHTML,
  },
  {
    id: 4,
    title: "ReactJS",
    lastLearned: "Học cách đây 23 giờ trước",
    image: Images.imgHTML,
  },
  {
    id: 5,
    title: "Taiwinld ",
    lastLearned: "Học cách đây 23 giờ trước",
    image: Images.imgHTML,
  },
  {
    id: 6,
    title: "Fullstack",
    lastLearned: "Học cách đây 23 giờ trước",
    image: Images.imgHTML,
  },
  {
    id: 7,
    title: "Javascript nâng cao",
    lastLearned: "Học cách đây 23 giờ trước",
    image: Images.imgHTML,
  },
];

export default function MyCoures() {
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
    <div className={style["my-courses-wrapper"]} ref={dropdownRef}>
      <span
        className={`${style["title-trigger"]} ${isOpen ? style["active"] : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        Khóa học của tôi
      </span>
      {isOpen && (
        <div className={style["courses-dropdown"]}>
          <div className={style["dropdown-header"]}>
            <h4>Khóa học của tôi</h4>
            <button className={style["view-all-btn"]}>Xem tất cả</button>
          </div>

          <div className={style["courses-list"]}>
            {listCourses.map((course) => (
              <div key={course.id} className={style["course-item"]}>
                <img
                  src={course.image}
                  alt={course.title}
                  className={style["course-thumb"]}
                />

                <div className={style["course-info"]}>
                  <h4 className={style["course-title"]}>{course.title}</h4>
                  <p className={style["last-learned"]}>{course.lastLearned}</p>

                  <div className={style["progress-bar-wrapper"]}>
                    <div
                      className={style["progress-bar-fill"]}
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
