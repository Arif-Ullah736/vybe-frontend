import { useCallback, useState } from "react";
import axios from "axios";
import { serverUrl } from "../App";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setProfileData, setUserData } from "../redux/userSlice";
import { useEffect } from "react";
import { FiLogOut } from "react-icons/fi";
import dp from "../assets/dp.jpg";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import FollowButton from "../components/FollowButton";
import Post from "../components/Post";
import { setSelectedUser } from "../redux/messageSlice";
const Profile = () => {
  const { userName } = useParams();
  const dispatch = useDispatch();
  const { profileData, userData } = useSelector((state) => state.user);
  const { postData } = useSelector((state) => state.post);
  const [postType, setPostType] = useState("post");

  const navigate = useNavigate();

  const handleProfile = useCallback(async () => {
    console.log("profile clicke...");
    try {
      const response = await axios.get(
        `${serverUrl}/api/v1/user/getProfile/${userName}`,
        { withCredentials: true },
      );
      dispatch(setProfileData(response.data.data));
      console.log("profile data", response.data);
    } catch (error) {
      console.log(error);
    }
  }, [userName, dispatch]);

  useEffect(() => {
    handleProfile();
  }, [handleProfile]);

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
    <div className="vybe-page w-full min-h-screen bg-[#09090f]">
      {/* top content */}
      <header className="flex min-h-[68px] w-full items-center gap-3 border-b border-white/10 bg-[#0b0b11]/75 px-4 text-white backdrop-blur-xl sm:min-h-[76px] sm:px-8">
        <BackButton
          onClick={() => navigate("/")}
        />
        <h1 className="min-w-0 flex-1 truncate text-center text-base font-semibold sm:text-lg">
          {userName}
        </h1>
        <button
          type="button"
          onClick={handleLogOut}
          className="flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-rose-400/20 bg-rose-500/10 px-3 text-sm font-semibold text-rose-300 transition-colors hover:border-rose-400/40 hover:bg-rose-500/20 hover:text-rose-200 sm:px-4 sm:text-base"
        >
          <FiLogOut className="h-4 w-4" aria-hidden="true" />
          <span>Log out</span>
        </button>
      </header>

      {/* user profile */}
      <div className="flex items-start justify-center w-full min-h-[150px] pt-5 px-3 gap-4 sm:gap-8 lg:gap-[50px]">
        {/* profile image */}
        <div className="w-[80px] h-[80px] shrink-0 aspect-square overflow-hidden rounded-full border-2 border-black md:w-[140px] md:h-[140px]">
          <img
            src={profileData?.profileImage || dp}
            alt=""
            className="block h-full w-full object-cover"
          />
        </div>
        {/* profile details */}
        <div className="min-w-0 flex-1 text-white">
          <p className="break-words text-xl font-semibold sm:text-2xl">
            {profileData?.name}
          </p>
          <p className="text-sm text-gray-300 sm:text-base">
            {profileData?.profession || "New User"}
          </p>
          <p className="max-w-[42rem] break-words text-sm text-gray-400 sm:text-base">
            {profileData?.bio || "No bio available"}
          </p>
        </div>
      </div>

      {/* post followers folllowing detial */}
      <div className="flex items-center justify-between w-full min-h-[100px] text-white mt-2 gap-3 px-4 sm:justify-center sm:mt-8 sm:gap-10 md:gap-[60px] sm:px-[10%] pt-4 sm:pt-[30px]">
        {/* Post */}
        <div className="">
          <p className="text-[22px] md:text-[30px] font-semibold">
            {profileData?.posts.length}
          </p>
          <p className="text-[18px] md:text-[22px] text-[#ffffffc7]">Posts </p>
        </div>

        {/* Followers */}
        <div className=" ">
          <div className="">
            {/* followers image  */}
            <div className="relative flex items-center ">
              {profileData?.followers
                ?.filter((user) => user?.userName)
                .slice(0, 3)
                .map((user, index) => (
                <div
                  key={index}
                  className="w-[40px] h-[40px] shrink-0 overflow-hidden rounded-full border-2 border-black"
                  style={{ marginLeft: index > 0 ? "-15px" : "0" }}
                >
                  <Link
                    to={`/profile/${encodeURIComponent(user.userName)}`}
                    aria-label={`Open ${user.userName}'s profile`}
                    className="block h-full w-full"
                  >
                    <img
                      src={user?.profileImage || dp}
                      alt=""
                      className="block h-full w-full object-cover"
                    />
                  </Link>
                </div>
                ))}
              {/* followers length */}
              <div className="text-[22px] text-white md:text-[30px] font-semibold ml-2 ">
                {profileData?.followers.length}
              </div>
            </div>
          </div>

          <div className="text-[18px] md:text-[22px] text-[#ffffffc7]">
            Followers{" "}
          </div>
        </div>

        {/* Following */}
        <div className=" ">
          <div className="">
            {/* following image  */}
            <div className="relative flex items-center ">
              {profileData?.following
                ?.filter((user) => user?.userName)
                .slice(0, 3)
                .map((user, index) => (
                <div
                  key={index}
                  className="w-[40px] h-[40px] shrink-0 overflow-hidden rounded-full border-2 border-black"
                  style={{ marginLeft: index > 0 ? "-15px" : "0" }}
                >
                  <Link
                    to={`/profile/${encodeURIComponent(user.userName)}`}
                    aria-label={`Open ${user.userName}'s profile`}
                    className="block h-full w-full"
                  >
                    <img
                      src={user?.profileImage || dp}
                      alt=""
                      className="block h-full w-full object-cover"
                    />
                  </Link>
                </div>
                ))}
              {/* following length */}
              <div className="text-[22px] text-white md:text-[30px] font-semibold ml-2 ">
                {profileData?.following.length}
              </div>
            </div>
          </div>

          <div className="text-[18px] md:text-[22px] text-[#ffffffc7]">
            Following{" "}
          </div>
        </div>
      </div>

      {/* Edit Profile Button */}
      <div className="mt-[10px] flex h-[80px] w-full items-center justify-center gap-2 px-3 sm:gap-[20px] sm:px-0">
        {profileData?._id === userData?._id && (
          <button
            onClick={() => navigate("/editprofile")}
            className="vybe-primary font-bold px-4 h-10 min-w-[150px] rounded-xl cursor-pointer"
          >
            Edit Profile
          </button>
        )}

        {profileData?._id !== userData?._id && (
          <>
            <FollowButton
              tailwind={
                "vybe-primary h-10 min-w-0 flex-1 cursor-pointer rounded-xl px-4 font-bold sm:min-w-[150px] sm:flex-none"
              }
              targetUserId={profileData?._id}
              onFollowChange={handleProfile}
            />

            <button
              className="h-10 min-w-0 flex-1 cursor-pointer rounded-xl border border-white/10 bg-[#1a1a24] px-4 font-bold text-white hover:border-violet-400/60 sm:min-w-[150px] sm:flex-none"
              onClick={() => {
                dispatch(setSelectedUser(profileData));
                navigate("/messageArea");
              }}
            >
              Message
            </button>
          </>
        )}
      </div>

      {/* footer part */}
      <div className=" w-full min-h-[100vh] flex justify-center ">
        <div className="w-full max-w-[900px] flex flex-col items-center rounded-t-[30px] bg-[#101018] border border-white/10 relative gap-5 pt-[30px] pb-[100px] px-0 sm:px-4">
          {profileData?._id === userData?._id && (
            <div className="w-[80%] sm:w-[60%] max-w-[400px] h-[64px] bg-[#191923] border border-white/10 rounded-full flex justify-center items-center gap-2 p-1.5">
              {/* post  */}
              <div
                className={` ${postType === "post" ? "vybe-primary" : "text-gray-400 hover:text-white"} flex-1 h-full flex justify-center items-center text-sm sm:text-base font-semibold rounded-full cursor-pointer`}
                onClick={() => setPostType("post")}
              >
                Post
              </div>
              {/* saved  */}
              <div
                className={` ${postType === "saved" ? "vybe-primary" : "text-gray-400 hover:text-white"} flex-1 h-full flex justify-center items-center text-sm sm:text-base font-semibold rounded-full cursor-pointer`}
                onClick={() => setPostType("saved")}
              >
                Saved
              </div>
            </div>
          )}

          <Navbar />
          {profileData?._id === userData?._id && (
            <>
              {postType === "post" &&
                postData.map(
                  (post, index) =>
                    post.author?._id == profileData?._id && (
                      <Post post={post} key={index} />
                    ),
                )}
              {postType === "saved" &&
                postData.map(
                  (post, index) =>
                    userData.saved.includes(post?._id) && (
                      <Post post={post} key={index} />
                    ),
                )}
            </>
          )}

          {profileData?._id !== userData?._id && (
            <>
              {postData.map(
                (post, index) =>
                  post.author?._id == profileData?._id && (
                    <Post post={post} key={index} />
                  ),
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
