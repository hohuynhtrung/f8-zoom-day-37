import style from "./SearchForm.module.scss";
import Images from "../../../assets/images";
import Icons from "../../../assets/icons";
import { useEffect, useRef, useState } from "react";

const searchResults = {
  courses: [
    {
      id: 1,
      title: "Javascript cơ bản",
      description: "Khóa học",
      image: Images.imgJS,
    },
    {
      id: 2,
      title: "HTML&CSS cơ bản",
      description: "Khóa học",
      image: Images.imgHTML,
    },
    {
      id: 3,
      title: "ReactJS cơ bản",
      description: "Khóa học",
      image: Images.imgReact,
    },
  ],
  articles: [
    {
      id: 1,
      title: "Tổng hợp các sản phẩm của học viên",
      description: "6 phút đọc",
      image: Images.imgArticle,
    },
    {
      id: 2,
      title:
        "[Phần 1] Tạo dự án ReactJS với Webpack và Babel đá dá da sda dá d a",
      description: "12 phút đọc",
      image: Images.imgArticle,
    },
    {
      id: 3,
      title: "Cách đưa code lên GitHub và tạo GitHub Pages",
      description: "4 phút đọc",
      image: Images.imgArticle,
    },
  ],
  videos: [
    {
      id: 1,
      title: "Kết nối ExpressJS đến Postgres dành cho dev",
      description: "112 lượt xem",
      image: Images.imgArticle,
    },
    {
      id: 2,
      title: "Thực hành tạo dự án ExpressJS",
      description: "52 lượt xem",
      image: Images.imgArticle,
    },
    {
      id: 3,
      title: "Thực hành tạo dự án ReactJS",
      description: "68 lượt xem",
      image: Images.imgArticle,
    },
  ],
};
export default function SearchForm() {
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef(null);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={style["search-header"]} ref={searchRef}>
      <div className={style["search-input-box"]}>
        <span className={style["search-icon"]}>
          <img src={Icons.iconSearch} alt="Search Icon" />
        </span>
        <input
          value={keyword}
          type="text"
          placeholder="Tìm kiếm khóa học, bài viết, hỏi đáp..."
          className={style["search-input"]}
          onChange={(e) => setKeyword(e.target.value)}
          onFocus={() => setIsOpen(true)}
        />

        {isOpen && keyword.length > 0 && (
          <div
            className={`${style["search-result-dropdown"]} ${
              isOpen && keyword.length > 0 ? style["show"] : ""
            }`}
          >
            <div className={style["result-section"]}>
              <div className={style["section-header"]}>
                <h5>HÓA HỌC</h5>
                <button className={style["view-more"]}>Xem thêm</button>
              </div>
              {searchResults.courses.map((item) => (
                <div key={item.id} className={style["result-item"]}>
                  <span className={style["item-icon"]}>
                    <img src={item.image} alt="" />
                  </span>
                  <div className={style["item-info"]}>
                    <h6>{item.title}</h6>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={style["result-section"]}>
              <div className={style["section-header"]}>
                <h5>BÀI VIẾT</h5>
                <button className={style["view-more"]}>Xem thêm</button>
              </div>
              {searchResults.articles.map((item) => (
                <div key={item.id} className={style["result-item"]}>
                  <span className={style["item-icon"]}>
                    <img src={item.image} alt="" />
                  </span>
                  <div className={style["item-info"]}>
                    <h6>{item.title}</h6>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={style["result-section"]}>
              <div className={style["section-header"]}>
                <h5>VIDEO</h5>
                <button className={style["view-more"]}>Xem thêm</button>
              </div>
              {searchResults.videos.map((item) => (
                <div key={item.id} className={style["result-item"]}>
                  <span className={style["item-icon"]}>
                    <img src={item.image} alt="" />
                  </span>
                  <div className={style["item-info"]}>
                    <h6>{item.title}</h6>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
