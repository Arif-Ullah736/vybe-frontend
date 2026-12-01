import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import OnlineUsers from "../components/OnlineUsers";

const Messages = () => {
  const navigate = useNavigate();
  return (
    <div className="flex h-screen w-full flex-col gap-5 bg-black p-5">
      <div className="flex h-20 w-full items-center gap-5 px-5">
        <FaArrowLeft
          className="h-6 w-6 cursor-pointer text-white lg:hidden"
          onClick={() => navigate(`/`)}
        />
        <h1 className="text-[22px] font-semibold text-white">Messages</h1>
      </div>
      <OnlineUsers />
    </div>
  );
};

export default Messages;
