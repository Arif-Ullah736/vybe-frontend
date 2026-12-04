import logo5 from "../assets/logo5.png";
import StoryDp from "./StoryDp";
import Navbar from "./Navbar";
import NotificationBell from "./NotificationBell";
import { useSelector } from "react-redux";
import Post from "./Post";
import { MdOutlineMessage } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const Feed = () => {
  const { postData } = useSelector((state) => state.post);
  const { userData } = useSelector((state) => state.user);
  const { storyList, currentUserStory } = useSelector((state) => state.story);
  const navigate = useNavigate();

  return (
    <div className="w-full min-w-0 xl:w-1/2 min-h-[100vh] lg:h-[100vh] bg-[#09090f]/90 relative lg:overflow-y-auto overflow-hidden">
      {/* users profile */}
      <div className="w-full min-h-[80px] flex items-center justify-between px-4 py-3 sm:px-5 xl:hidden">
        <img src={logo5} alt="" className="w-[80px] " />
        <div className="flex items-center gap-[10px]">
          <NotificationBell />
          <MdOutlineMessage
            className="text-white w-[25px] h-[25px]"
            onClick={() => navigate("/messages")}
          />
        </div>
      </div>

      {(currentUserStory || storyList?.length > 0) && (
        <div className="no-scrollbar w-full flex overflow-x-auto gap-4 items-center px-4 py-4 sm:gap-5 sm:px-5">
          {currentUserStory && (
            <StoryDp
              userName="Your Story"
              profileImage={userData?.profileImage}
              story={currentUserStory}
            />
          )}
          {storyList?.map((story, index) => (
            <StoryDp
              key={index}
              userName={story.author.userName}
              profileImage={story.author.profileImage}
              story={story}
            />
          ))}
        </div>
      )}

      {/* posts  */}
      <div className="w-full min-h-screen flex flex-col items-center gap-5 p-2.5 pt-8 sm:pt-10 bg-[#0d0d14] border-t border-white/10 rounded-t-[36px] sm:rounded-t-[48px] relative pb-[120px]">
        <Navbar />
        {/* post data */}
        {postData?.map((post, index) => (
          <Post key={index} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
