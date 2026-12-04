import React from "react";
import { useDispatch, useSelector } from "react-redux";
import dp from "../assets/dp.jpg";
import { useNavigate } from "react-router-dom";
import FollowButton from "./FollowButton";
const OtherUser = ({ user }) => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();

  return (
    <div className="w-full h-[80px] flex items-center justify-between border-b-2 border-gray-800">
      <div className="flex min-w-0 items-center gap-[10px]">
        <div
          className="w-[50px] h-[50px] rounded-full border-2 border-black cursor-pointer overflow-hidden"
          onClick={() => navigate(`/profile/${user?.userName}`)}
        >
          <img
            src={user?.profileImage || dp}
            alt=""
            className="w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="truncate text-[18px] text-white font-semibold">
            {user?.userName}
          </div>
          <div className="truncate text-[15px] text-gray-400 font-semibold">
            {user?.name}
          </div>
        </div>
      </div>
      <FollowButton
        tailwind={`shrink-0 whitespace-nowrap px-[10px] w-[100px] py-[5px] h-[40px] bg-[#1a1a24] text-white border border-white/10 hover:border-violet-400/60 rounded-2xl`}
        targetUserId={user._id}
      />
    </div>
  );
};

export default OtherUser;
