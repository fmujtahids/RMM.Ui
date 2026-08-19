import { Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";
import MainPage from "../Pages/MainPage";
import UpdateAdd from "../Pages/UpdateAdd";
import ViewDetails from "../Pages/ViewDetails";
import Auth from "../Pages/Auth";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/MainPage" element={<MainPage />} />
      <Route path="/UpdateAdd" element={<UpdateAdd />} />
      <Route path="/ViewDetails/:id" element={<ViewDetails />} />
      <Route path="/Auth" element={<Auth />} />
    </Routes>
  );
};

export default AppRoutes;
