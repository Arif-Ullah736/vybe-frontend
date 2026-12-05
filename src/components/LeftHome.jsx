import logo5 from "../assets/logo5.png";
import dp from "../assets/dp.jpg";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import OtherUser from "./OtherUser";
import NotificationBell from "./NotificationBell";
import { Link } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";

const LeftHome = () => {
  const { userData, suggestedUsers } = useSelector((state) => state.user);
  console.log("==>", userData);
  const dispatch = useDispatch();

  const handleLogOut = async () => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/v1/auth/signout`,
        {},
        { withCredentials: true },
      );
      dispatch(setUserData(null));
      console.log(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="hidden xl:block xl:w-1/4 min-h-screen bg-[#0b0b11]/90 border-r border-white/10">
      <div className="w-full h-[100px] flex items-center justify-between p-[20px] ">
        <img src={logo5} alt="" className="w-[80px] " />
        <div>
          <NotificationBell desktopPanel />
        </div>
      </div>

      {/* user profile  */}
      <div className="flex justify-between items-center gap-[10px] px-[10px] border-b border-white/10 py-[10px]">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="w-[70px] h-[70px] shrink-0 rounded-full border-2 border-fuchsia-400/60 cursor-pointer overflow-hidden">
            <Link
              to={`/profile/${encodeURIComponent(userData?.userName || "")}`}
              aria-label="Open your profile"
              className="block h-full w-full"
            >
              <img
                src={userData?.profileImage || dp}
                alt=""
                className="w-full object-cover"
              />
            </Link>
          </div>
          <div className="min-w-0">
            <div className="truncate text-[18px] text-white font-semibold">
              {userData?.userName}
            </div>
            <div className="truncate text-[15px] text-gray-400 font-semibold">
              {userData?.name}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogOut}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-sm font-semibold text-rose-300 transition-colors hover:border-rose-400/40 hover:bg-rose-500/20 hover:text-rose-200 focus-visible:outline-2 focus-visible:outline-rose-400"
        >
          <FiLogOut className="h-4 w-4" aria-hidden="true" />
          Log out
        </button>
      </div>

      {/* suggested users */}
      <div className="w-full flex flex-col  gap-[20px] p-[20px]">
        <h1 className="text-white text-[19px]">Suggested Users</h1>
        {suggestedUsers.slice(0, 3).map((user, index) => (
          <div key={index}>
            <OtherUser user={user} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeftHome;
