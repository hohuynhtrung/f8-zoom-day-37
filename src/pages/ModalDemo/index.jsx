import { useState } from "react";
import Modal from "../../components/Modal";
import style from "./ModalDemo.module.scss";

export default function ModalDemo() {
  const [modalType, setModalType] = useState(null);
  const closeModal = () => setModalType(null);
  return (
    <div className={style["modal-system"]}>
      <h2>Demo Modal System</h2>
      <div className={style["modal-btn"]}>
        <button onClick={() => setModalType("basic")}>Basic Modal</button>
        <button onClick={() => setModalType("animation")}>
          Modal + Animation (300ms)
        </button>
        <button onClick={() => setModalType("noOverlay")}>
          No Close on Overlay Click
        </button>
        <button onClick={() => setModalType("noEsc")}>No Close on Esc</button>
        <button onClick={() => setModalType("customClass")}>
          Custom ClassName
        </button>
      </div>
      <Modal isOpen={modalType === "basic"} onRequestClose={closeModal}>
        <h3>Basic Modal</h3>
        <p>Modal cơ bản, tắt mở lập tức!</p>
        <button onClick={closeModal}>Đóng</button>
      </Modal>

      <Modal
        isOpen={modalType === "animation"}
        onRequestClose={closeModal}
        closeTimeoutMS={300}
        onAfterOpen={() => console.log("Đã mở hoàn toàn")}
        onAfterClose={() => console.log("Đã đóng hoàn toàn")}
      >
        <h3>Animation</h3>
        <p>Modal này có hiệu ứng fade-out kéo dài 300ms trước khi biến mất</p>
        <button onClick={closeModal}>Đóng</button>
      </Modal>

      <Modal
        isOpen={modalType === "noOverlay"}
        onRequestClose={closeModal}
        shouldCloseOnOverlayClick={false}
      >
        <h3>Khóa Click nền đen</h3>
        <p>Bạn click ra ngoài nền đen thoải mái, modal sẽ không đóng đâu</p>
        <button onClick={closeModal}>Đóng</button>
      </Modal>

      <Modal
        isOpen={modalType === "noEsc"}
        onRequestClose={closeModal}
        shouldCloseOnEsc={false}
      >
        <h3>Khóa nút ESC</h3>
        <p>Hãy thữ bấm nút ESC trên bàn phím xem, không tắt được đâu nhé</p>
        <button onClick={closeModal}>Đóng</button>
      </Modal>

      <Modal
        isOpen={modalType === "customClass"}
        onRequestClose={closeModal}
        overlayClassName="my-custom-overlay"
        className="my-custom-modal"
      >
        <h3>Custom ClassName</h3>
        <p>Modal này dùng overlay và className riêng để override style.</p>
        <button onClick={closeModal}>Đóng</button>
      </Modal>
    </div>
  );
}
