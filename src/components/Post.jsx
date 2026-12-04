import { useState } from "react";
import dp from "../assets/dp.jpg";
import VideoPlayer from "./VideoPlayer";
import { GoHeart } from "react-icons/go";
import { GoHeartFill } from "react-icons/go";
import { MdOutlineInsertComment } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { IoBookmark } from "react-icons/io5";
import { IoBookmarkOutline } from "react-icons/io5";
import { BiSolidSend } from "react-icons/bi";
import axios from "axios";
import { serverUrl } from "../App";
import { setPostData } from "../redux/postSlice";
import { setUserData } from "../redux/userSlice";
import FollowButton from "./FollowButton";
import { useNavigate } from "react-router-dom";

const Post = ({ post }) => {
  const { userData } = useSelector((state) => state.user);
  const { postData } = useSelector((state) => state.post);
  const [showComment, setShowComment] = useState(false);
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const openAuthorProfile = () => {
    if (post.author?.userName) {
      navigate(`/profile/${post.author.userName}`);
    }
  };

  //  handle like
  const handleLike = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/v1/post/like/${post._id}`,
        { withCredentials: true },
      );
      const updatedPost = result.data.data;
      const updatedPosts = postData.map((p) =>
        p._id === post._id ? updatedPost : p,
      );
      dispatch(setPostData(updatedPosts));
    } catch (error) {
      console.log(error);
    }
  };

  // handle comment
  const handleComment = async () => {
    if (!message.trim()) return;
    try {
      const result = await axios.post(
        `${serverUrl}/api/v1/post/comment/${post._id}`,
        { message },
        { withCredentials: true },
      );
      const updatedPost = result.data.data;
      const updatedPosts = postData.map((p) =>
        p._id === post._id ? updatedPost : p,
      );
      dispatch(setPostData(updatedPosts));
      setMessage(""); // Clear input after posting
    } catch (error) {
      console.log(error);
    }
  };

  // handle save
  const handleSave = async () => {
    try {
      await axios.get(`${serverUrl}/api/v1/post/save/${post._id}`, {
        withCredentials: true,
      });

      // Update only the saved array without replacing entire user data
      const isSaved = userData?.saved?.includes(post._id);
      const updatedSaved = isSaved
        ? userData.saved.filter((id) => id !== post._id)
        : [...(userData.saved || []), post._id];

      dispatch(
        setUserData({
          ...userData,
          saved: updatedSaved,
        }),
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="vybe-card w-[94%] sm:w-[90%] max-w-[700px] flex flex-col gap-2.5 text-white items-center rounded-2xl pb-5 overflow-hidden">
      <div className="w-full min-h-[80px] flex justify-between items-center gap-2 px-2.5 sm:px-4">
        <div
          className="flex items-center justify-center gap-[20px] cursor-pointer"
          onClick={openAuthorProfile}
        >
          <div className="w-[60px] h-[60px] rounded-full border-2 border-black cursor-pointer overflow-hidden">
            <img
              src={post.author?.profileImage || dp}
              alt=""
              className="w-full object-cover"
            />
          </div>
          <div className="font-semibold truncate max-w-[120px] sm:max-w-[200px] cursor-pointer">
            {post.author?.userName}
          </div>
        </div>
        {userData?._id &&
          post.author?._id &&
          userData._id !== post.author._id && (
            <FollowButton
              tailwind={`vybe-primary shrink-0 whitespace-nowrap px-2.5 w-[88px] md:w-[96px] py-[5px] h-[30px] md:h-[40px] rounded-2xl text-[14px] md:text-[16px]`}
              targetUserId={post.author._id}
            />
          )}
      </div>

      <div className="w-[80%]   flex    items-center justify-center ">
        {post.mediaType === "image" && (
          <div className="w-full sm:w-[80%] flex items-center justify-center">
            <img
              src={post.media}
              alt=""
              className="  w-[80%] rounded-2xl max-w-full object-cover"
            />
          </div>
        )}

        {post.mediaType === "video" && (
          <div className="w-[80%]  flex flex-col items-center justify-center ">
            <VideoPlayer media={post.media} />
          </div>
        )}
      </div>

      <div className="w-full flex items-center justify-between px-4 pt-1 sm:px-5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label={
              post.likes?.includes(userData?._id) ? "Unlike post" : "Like post"
            }
            aria-pressed={post.likes?.includes(userData?._id) || false}
            onClick={handleLike}
            className="flex items-center justify-center rounded-full text-white/90 transition hover:scale-110 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-400"
          >
            {post.likes?.includes(userData?._id) ? (
              <GoHeartFill className="h-7 w-7 text-red-500" />
            ) : (
              <GoHeart className="h-7 w-7" />
            )}
          </button>
          <button
            type="button"
            aria-label="Show or hide comments"
            aria-expanded={showComment}
            onClick={() => setShowComment((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-full text-white/90 transition hover:scale-110 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-400"
          >
            <MdOutlineInsertComment
              className="h-6 w-6"
            />
            <span className="text-sm text-white/70">
              {post.comments?.length || 0}
            </span>
          </button>
        </div>
        <button
          type="button"
          aria-label={
            userData?.saved?.includes(post._id)
              ? "Remove saved post"
              : "Save post"
          }
          aria-pressed={userData?.saved?.includes(post._id) || false}
          onClick={handleSave}
          className="rounded-full text-white/90 transition hover:scale-110 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-400"
        >
          {userData?.saved?.includes(post._id) ? (
            <IoBookmark className="h-6 w-6" />
          ) : (
            <IoBookmarkOutline className="h-6 w-6" />
          )}
        </button>
      </div>

      <div className="w-full space-y-1 px-4 sm:px-5">
        <p className="text-sm font-semibold text-white">
          {post.likes?.length || 0} likes
        </p>
        {post.caption && (
          <p className="break-words whitespace-pre-wrap text-sm leading-relaxed text-white/85">
            <span className="mr-1.5 font-semibold text-white">
              {post.author?.userName}
            </span>
            {post.caption}
          </p>
        )}
      </div>

      {/* show comment section */}
      {showComment && (
        <div className="w-full flex flex-col  gap-[30px] pb-[20px] ">
          <div className="w-full h-[80px] flex items-center justify-between  px-[20px] relative">
            <div className="w-[60px] h-[60px] rounded-full border-2 border-black cursor-pointer overflow-hidden">
              <img
                src={post.author?.profileImage || dp}
                alt=""
                className="w-full object-cover"
              />
            </div>
            <input
              type="text"
              placeholder="write comment..."
              className="vybe-input px-[10px] border-b-2 border-b-gray-500 w-[90%] rounded-lg text-white placeholder:text-gray-500 outline-none h-[40px]"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button
              className="absolute right-[20px] cursor-pointer"
              onClick={handleComment}
            >
              <BiSolidSend className="w-[25px] h-[25px]" />
            </button>
          </div>
          <div className="w-full max-h-[300px] overflow-auto px-[20px]">
            {post.comments?.map((com, index) => {
              if (!com) return null;
              const authorName =
                com?.author?.userName || com?.authorName || "Unknown";
              const authorImage = com?.author?.profileImage || dp;
              return (
                <div
                  key={index}
                  className="flex gap-[10px] mb-[15px] items-start"
                >
                  <div className="w-[40px] h-[40px] rounded-full border-2 border-black cursor-pointer overflow-hidden flex-shrink-0">
                    <img
                      src={authorImage}
                      alt="user"
                      className="w-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{authorName}</div>
                    <div className="text-sm text-gray-300 break-words">{com?.message || ""}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;
