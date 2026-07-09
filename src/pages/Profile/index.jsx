import { useEffect, useState } from "react";
import style from "./Profile.module.scss";
import Images from "../../assets/images";

export default function Profile() {
  const [avatarPreview, setAvatarPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview);
    }

    const blobUrl = URL.createObjectURL(file);

    setAvatarPreview(blobUrl);
  };

  useEffect(() => {
    return () => {
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  return (
    <div className={style["profile-container"]}>
      <div className={style["profile-card"]}>
        <h2 className={style["title"]}>Cài đặt thông tin cá nhân</h2>
        <p className={style["sub-title"]}>
          Quản lý ảnh đại diện và thông tin tài khoản của bạn
        </p>

        <div className={style["avatar-section"]}>
          <div className={style["avatar-preview-container"]}>
            <img
              src={avatarPreview || Images.imgUser}
              alt="Avatar Preview"
              className={style["avatar-img"]}
            />
          </div>

          <div className={style["upload-controls"]}>
            <label
              htmlFor="avatar-file-input"
              className={style["upload-label-btn"]}
            >
              Chọn ảnh từ máy tính
            </label>
            <input
              type="file"
              id="avatar-file-input"
              accept="image/*"
              className={style["hidden-file-input"]}
              onChange={handleFileChange}
            />
            <span className={style["upload-note"]}>
              Hỗ trợ định dạng: JPG, PNG, GIF.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
