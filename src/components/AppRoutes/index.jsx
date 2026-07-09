import { Route, Routes } from "react-router-dom";
import DefaultLayout from "../../DefalutLayout";
import Home from "../../pages/Home";
import ModalDemo from "../../pages/ModalDemo";
import Profile from "../../pages/Profile";
import ScrollDemo from "../../pages/ScrollDemo";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<DefaultLayout />}>
        <Route index element={<Home />} />
        <Route path="modal-demo" element={<ModalDemo />} />
        <Route path="profile" element={<Profile />} />
        <Route path="scroll-demo" element={<ScrollDemo />} />
      </Route>
    </Routes>
  );
}
