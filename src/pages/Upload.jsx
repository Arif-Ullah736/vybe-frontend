import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { PiCalendarPlusBold } from "react-icons/pi";
import VideoPlayer from "../components/VideoPlayer";
import { serverUrl } from "../App";
import axios from "axios";
import { setPostData } from "../redux/postSlice";
import { setLoopData } from "../redux/loopSlice";
import { setCurrentUserStory } from "../redux/storySlice";
import { ClipLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";

const Upload = () => {
  const navigate = useNavigate();
  const [uploadType, setUploadType] = useState("post");
  const [frontEndMedia, setFronEndMedia] = useState(null);
  const [backEndMedia, setBackEndMedia] = useState(null);
  const mediaInput = useRef();
  const [mediaType, setMediaType] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const { postData } = useSelector((state) => state.post);
  const { loopData } = useSelector((state) => state.loop);
  const { storyData } = useSelector((state) => state.story);

  // handle media file selection
  const handleMedia = (e) => {
    const file = e.target.files[0];
    setFronEndMedia(URL.createObjectURL(file));
    setBackEndMedia(file);
    if (file.type.includes("image")) {
      setMediaType("image");
    } else {
      setMediaType("video");
    }
  };
  const uploadPost = async () => {
    try {
      const formData = new FormData();
      formData.append("uploadMedia", backEndMedia);
      formData.append("caption", caption);
      formData.append("mediaType", mediaType);
      const result = await axios.post(
        `${serverUrl}/api/v1/post/uploadPost`,
        formData,
        {
          withCredentials: true,
        },
      );
      console.log("result : ", result);
      dispatch(setPostData([result.data.data, ...postData]));
      setLoading(false);
      navigate("/");
    } catch (err) {
      console.log("❌ Upload error:", err);
      setLoading(false);
    }
  };

  const uploadStory = async () => {
    try {
      const formData = new FormData();
      formData.append("media", backEndMedia);
      formData.append("mediaType", mediaType);
      const result = await axios.post(
        `${serverUrl}/api/v1/story/upload`,
        formData,
        {
          withCredentials: true,
        },
      );
      console.log("result : ", result);
      // setUserData((prev) => ({ ...prev, story: result.data }));
      dispatch(setCurrentUserStory(result.data));
      setLoading(false);
      navigate("/");
    } catch (err) {
      console.log("❌ Upload error:", err);
      setLoading(false);
    }
  };

  const uploadLoop = async () => {
    try {
      const formData = new FormData();
      formData.append("video", backEndMedia);
      formData.append("caption", caption);
      const result = await axios.post(
        `${serverUrl}/api/v1/loop/upload`,
        formData,
        {
          withCredentials: true,
        },
      );
      console.log("result : ", result);
      dispatch(setLoopData([...loopData, result.data]));
      setLoading(false);
      navigate("/");
    } catch (err) {
      console.log("❌ Upload error:", err);
      setLoading(false);
    }
  };

  // handle media upload
  const handleUpload = () => {
    console.log("button was clicked");
    setLoading(true);
    if (uploadType === "post") {
      uploadPost();
    }
    if (uploadType === "story") {
      uploadStory();
    }
    if (uploadType === "loop") {
      uploadLoop();
    }
  };

  return (
    <div className="vybe-page w-full min-h-screen flex items-center flex-col bg-[#09090f] pb-10 overflow-x-hidden">
      <div className="  w-full h-[80px] flex items-center gap-[20px] px-[20px]">
        <FaArrowLeft
          className="w-[25px] h-[25px] cursor-pointer  text-white"
          onClick={() => navigate(`/`)}
        />
        <h1 className="text-white text-[22px] font-semibold">Upload Media</h1>
      </div>

      <div className="w-[90%] max-w-[600px] h-[68px] bg-[#171720] border border-white/10 rounded-full flex justify-around items-center gap-2 p-1.5 shadow-lg shadow-black/20">
        {/* post  */}
        <div
          className={`${uploadType === "post" ? "vybe-primary" : "text-gray-400 hover:text-white"} flex-1 h-full flex justify-center items-center text-sm sm:text-base font-semibold rounded-full cursor-pointer`}
          onClick={() => setUploadType("post")}
        >
          Post
        </div>
        {/* story  */}
        <div
          className={`${uploadType === "story" ? "vybe-primary" : "text-gray-400 hover:text-white"} flex-1 h-full flex justify-center items-center text-sm sm:text-base font-semibold rounded-full cursor-pointer`}
          onClick={() => setUploadType("story")}
        >
          Story
        </div>
        {/* loop  */}
        <div
          className={`${uploadType === "loop" ? "vybe-primary" : "text-gray-400 hover:text-white"} flex-1 h-full flex justify-center items-center text-sm sm:text-base font-semibold rounded-full cursor-pointer`}
          onClick={() => setUploadType("loop")}
        >
          Loop
        </div>
      </div>

      {/* upload media section */}
      {!frontEndMedia && (
        <div
          className="w-[90%] max-w-[500px] h-[220px] sm:h-[250px] bg-[#12121a] border border-dashed border-white/20 flex flex-col items-center justify-center gap-2 mt-6 sm:mt-[15vh] rounded-3xl cursor-pointer hover:border-violet-400/60 hover:bg-[#171720]"
          onClick={() => mediaInput.current.click()}
        >
          <input
            type="file"
            accept={uploadType === "loop" ? "video/*" : ""}
            hidden
            ref={mediaInput}
            onChange={handleMedia}
          />
          <PiCalendarPlusBold
            className="text-white w-[25px]  h-[25px] cursor-pointer
"
          />
          <div className="text-white text-[20px] font-semibold">
            upload {uploadType}
          </div>
        </div>
      )}

      {frontEndMedia && (
        <div className="w-[90%] max-w-[500px] h-[250px] flex flex-col items-center justify-center mt-6 sm:mt-[15vh]">
          {mediaType === "image" && (
            <div className="w-[80%] max-w-[500px] h-[250px] flex flex-col items-center justify-center mt-[5vh]">
              <img
                src={frontEndMedia}
                alt=""
                className="  h-[60%] rounded-2xl"
              />
              {uploadType !== "story" && (
                <input
                  type="text"
                  value={caption}
                  placeholder="Write  caption..."
                  className="vybe-input w-full rounded-xl outline-none px-3 py-2 text-white placeholder:text-gray-500 mt-5"
                  onChange={(e) => setCaption(e.target.value)}
                />
              )}
            </div>
          )}

          {mediaType === "video" && (
            <div className="w-[80%] max-w-[500px] h-[250px] flex flex-col items-center justify-center mt-[5vh]">
              <VideoPlayer media={frontEndMedia} />
              {uploadType !== "story" && (
                <input
                  type="text"
                  value={caption}
                  placeholder="Write  caption..."
                  className="vybe-input w-full rounded-xl outline-none px-3 py-2 text-white placeholder:text-gray-500 mt-5"
                  onChange={(e) => setCaption(e.target.value)}
                />
              )}
            </div>
          )}
        </div>
      )}
      {frontEndMedia && (
        <button
          className="vybe-primary font-semibold py-[5px] px-[10px] w-[60%] max-w-[400px] h-[50px] rounded-2xl cursor-pointer mt-[50px]"
          onClick={handleUpload}
        >
          {loading ? (
            <ClipLoader size={30} color="black" />
          ) : (
            ` Upload ${uploadType} `
          )}
        </button>
      )}
    </div>
  );
};

export default Upload;
