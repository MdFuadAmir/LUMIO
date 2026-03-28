import { Outlet } from "react-router";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";
import DarkMood from "../Utils/DarkMode";

const Root = () => {
  return (
    <div>
      <Navbar />
      <div>
        <Outlet />
        <div title="Change Background" className="fixed bottom-24 right-4 z-50">
          <DarkMood />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Root;
