import { useEffect, useState } from "react";
import style from "./Modal.module.scss";

export default function Modal({
  isOpen,
  onAfterOpen,
  onAfterClose,
  onRequestClose,
  closeTimeoutMS = 0,
  overlayClassName = "",
  className = "",
  bodyOpenClassName = "modal-open",
  htmlOpenClassName = "modal-open",
  shouldCloseOnOverlayClick = true,
  shouldCloseOnEsc = true,
  children,
}) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isAnimate, setIsAnimate] = useState(false);

  useEffect(() => {
    let timeoutId;
    if (isOpen) {
      setShouldRender(true);
      timeoutId = setTimeout(() => {
        setIsAnimate(true);
        if (onAfterOpen) onAfterOpen();
      }, 10);
    } else {
      setIsAnimate(false);
      timeoutId = setTimeout(() => {
        setShouldRender(false);
        if (onAfterClose) onAfterClose();
      }, closeTimeoutMS);
    }

    return () => clearTimeout(timeoutId);
  }, [isOpen, closeTimeoutMS]);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add(bodyOpenClassName);
      document.documentElement.classList.add(htmlOpenClassName);
    } else if (!shouldRender) {
      document.body.classList.remove(bodyOpenClassName);
      document.documentElement.classList.remove(htmlOpenClassName);
    }

    return () => {
      document.body.classList.remove(bodyOpenClassName);
      document.documentElement.classList.remove(htmlOpenClassName);
    };
  }, [isOpen, shouldRender]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen && shouldCloseOnEsc && onRequestClose) {
        onRequestClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, shouldCloseOnEsc, onRequestClose]);

  if (!shouldRender) return null;

  return (
    <div
      className={`${style["modal-overlay"]} ${isAnimate ? style["fade-in"] : ""} ${overlayClassName}`}
      onClick={() =>
        shouldCloseOnOverlayClick && onRequestClose && onRequestClose()
      }
    >
      <div
        className={`${style["modal-content"]} ${isAnimate ? style["zoom-in"] : ""} ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
