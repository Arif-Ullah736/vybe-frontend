import { IoHomeSharp } from "react-icons/io5";
import { ImSearch } from "react-icons/im";
import { RxVideo } from "react-icons/rx";
import { PiCalendarPlusBold } from "react-icons/pi";
import dp from "../assets/dp.jpg";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
const Navbar = () => {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);

  return (
    <div className="w-[calc(100%-24px)] max-w-[600px] sm:w-[88%] lg:w-[40%] h-[64px] sm:h-[72px] bg-[#111119]/95 backdrop-blur-xl border border-white/10 flex justify-around items-center fixed rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.55)] z-[100] bottom-[12px] sm:bottom-[20px]">
      <div
        onClick={() => navigate("/")}
        className="text-white/75 hover:text-fuchsia-300 w-[25px] h-[25px] cursor-pointer"
      >
        <IoHomeSharp />
      </div>

      <Link
        to="/search"
        aria-label="Search"
        title="Search"
        className="flex h-10 w-10 items-center justify-center text-white/75 hover:text-fuchsia-300"
      >
        <ImSearch className="h-5 w-5" />
      </Link>

      <div
        className="text-white/75 hover:text-fuchsia-300 w-[25px] h-[25px] cursor-pointer
"
        onClick={() => navigate("/upload")}
      >
        <PiCalendarPlusBold />
      </div>

      <div
        className="text-white/75 hover:text-fuchsia-300 w-[25px] h-[25px] cursor-pointer"
        onClick={() => navigate("/loops")}
      >
        <RxVideo />
      </div>

      <div
        onClick={() => navigate(`/profile/${userData.userName}`)}
        className="w-[40px] h-[40px] rounded-full border-2 border-fuchsia-400/60 cursor-pointer overflow-hidden"
      >
        <img
          src={userData?.profileImage || dp}
          alt=""
          className="w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Navbar;
