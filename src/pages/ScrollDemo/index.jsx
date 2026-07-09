import GoToTop from "../../components/GoToTop";
import style from "./ScrollDemo.module.scss";

export default function ScrollDemo() {
  return (
    <div className={style["scroll-container"]}>
      <div className={style["scroll-header"]}>
        <h1>Scroll Demo</h1>
      </div>
      <div className={style["scroll-content"]}>
        {Array.from({ length: 12 }).map((_, index) => (
          <div className={style["text-block"]} key={index}>
            <h3>Đoạn văn số {index + 1}</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Asperiores at reiciendis, a debitis temporibus aliquam atque
              officia animi facere officiis, sint cupiditate voluptate
              perspiciatis accusamus alias veniam ad explicabo ut. Lorem ipsum
              dolor sit, amet consectetur adipisicing elit. Eum est ad deleniti
              necessitatibus provident harum minima officia sint cupiditate,
              adipisci inventore molestias ipsa quo cumque, architecto sit
              temporibus unde vero.
            </p>
          </div>
        ))}
      </div>
      <GoToTop />
    </div>
  );
}
