import { useEffect, useRef, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import dp from "../assets/dp.jpg";
import axios from "axios";
import { serverUrl } from "../App";
import { setProfileData, setUserData } from "../redux/userSlice";
import { ClipLoader } from "react-spinners";
import { IoCheckmark, IoChevronDown } from "react-icons/io5";
const EditProfile = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const imageInput = useRef();
  const genderDropdownRef = useRef(null);
  const [frontEndImage, setFrontEndImage] = useState(
    userData?.profileImage || dp,
  );
  const [backEndImage, setBackEndImage] = useState(null);
  const [name, setName] = useState(userData?.name || "");
  const [userName, setUserName] = useState(userData?.userName || "");
  const [bio, setBio] = useState(userData?.bio || "");
  const [profession, setProfession] = useState(userData?.profession || "");
  const [gender, setGender] = useState(userData?.gender || "");
  const [genderOpen, setGenderOpen] = useState(false);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!genderOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!genderDropdownRef.current?.contains(event.target)) {
        setGenderOpen(false);
      }
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("touchstart", closeOnOutsideClick);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("touchstart", closeOnOutsideClick);
    };
  }, [genderOpen]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackEndImage(file);
    setFrontEndImage(URL.createObjectURL(file));
  };

  const handleEditProfile = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("name", name);
      formData.append("userName", userName);
      formData.append("bio", bio);
      formData.append("profession", profession);
      formData.append("gender", gender);
      if (backEndImage) {
        formData.append("profileImage", backEndImage);
      }
      const response = await axios.post(
        `${serverUrl}/api/v1/user/editProfile`,
        formData,
        {
          withCredentials: true,
        },
      );
      console.log("data ...", response.data);
      dispatch(setUserData(response.data.data));
      dispatch(setProfileData(response.data.data));
      navigate(`/profile/${response.data.data.userName}`);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to update profile";
      alert("Error: " + errorMessage);
      console.log("EditProfile error:", error);
    }
  };

  return (
    <div className="vybe-page w-full min-h-[100vh] pb-5 bg-[#09090f] flex items-center flex-col gap-[20px]">
      <div className="  w-full h-[80px] flex items-center gap-[20px] px-[20px]">
        <FaArrowLeft
          className="w-[25px] h-[25px] cursor-pointer  text-white"
          onClick={() => navigate(`/profile/${userData?.userName}`)}
        />
        <h1 className="text-white text-[22px] font-semibold">Edit Profile</h1>
      </div>

      {/* profile  */}
      <div
        className="w-[80px] h-[80px] md:w-[100px] md:h-[100px] rounded-full border-2 border-black cursor-pointer overflow-hidden"
        onClick={() => imageInput.current.click()}
      >
        <input
          type="file"
          accept="image/*"
          ref={imageInput}
          className="hidden"
          hidden
          id="profileImageInput"
          onChange={handleImage}
        />
        <img src={frontEndImage} alt="" className="w-full object-cover" />
      </div>

      {/* change profile image */}
      <div
        className="text-violet-300 text-center text-[18px] font-semibold cursor-pointer hover:text-fuchsia-300"
        onClick={() => imageInput.current.click()}
      >
        Change Your Profile Picture
      </div>

      {/* edit profile input */}

      {/* name */}
      <input
        type="text"
        placeholder="Enter Your Name"
        className="vybe-input w-[90%] max-w-[600px] h-[60px] rounded-2xl text-white font-semibold outline-none px-[20px] placeholder:text-gray-500"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* user  name */}
      <input
        type="text"
        placeholder="Enter User Name"
        className="vybe-input w-[90%] max-w-[600px] h-[60px] rounded-2xl text-white font-semibold outline-none px-[20px] placeholder:text-gray-500"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />

      {/* bio*/}
      <input
        type="text"
        placeholder="Bio"
        className="vybe-input w-[90%] max-w-[600px] h-[60px] rounded-2xl text-white font-semibold outline-none px-[20px] placeholder:text-gray-500"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />

      {/* profession*/}
      <input
        type="text"
        placeholder="Profession"
        className="vybe-input w-[90%] max-w-[600px] h-[60px] rounded-2xl text-white font-semibold outline-none px-[20px] placeholder:text-gray-500"
        value={profession}
        onChange={(e) => setProfession(e.target.value)}
      />

      <div className="w-[90%] max-w-[600px]">
        <p
          id="gender-label"
          className="mb-2 block px-1 text-sm font-medium text-gray-300"
        >
          Gender
        </p>
        <div className="relative" ref={genderDropdownRef}>
          <button
            type="button"
            aria-labelledby="gender-label"
            aria-haspopup="listbox"
            aria-expanded={genderOpen}
            aria-controls="gender-options"
            onClick={() => setGenderOpen((open) => !open)}
            className={`vybe-input flex h-14 w-full items-center justify-between rounded-xl px-4 text-left text-base font-medium outline-none transition-colors hover:border-white/20 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 sm:h-[60px] sm:rounded-2xl sm:px-5 ${
              gender ? "text-white" : "text-gray-400"
            }`}
          >
            <span>{gender || "Select gender"}</span>
            <IoChevronDown
              aria-hidden="true"
              className={`h-5 w-5 shrink-0 text-gray-400 transition-transform ${
                genderOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {genderOpen && (
            <div
              id="gender-options"
              role="listbox"
              aria-labelledby="gender-label"
              className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-h-52 overflow-y-auto rounded-xl border border-white/10 bg-[#15151f] p-1.5 shadow-xl shadow-black/40 sm:max-h-60 sm:rounded-2xl sm:p-2"
            >
              {[
                { label: "Select gender", value: "" },
                { label: "Male", value: "Male" },
                { label: "Female", value: "Female" },
                { label: "Other", value: "Other" },
              ].map((option) => (
                <button
                  key={option.value || "empty"}
                  type="button"
                  role="option"
                  aria-selected={gender === option.value}
                  onClick={() => {
                    setGender(option.value);
                    setGenderOpen(false);
                  }}
                  className={`flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-violet-400 sm:px-4 sm:text-base ${
                    gender === option.value
                      ? "text-violet-300"
                      : "text-white/85"
                  }`}
                >
                  {option.label}
                  {gender === option.value && (
                    <IoCheckmark
                      aria-hidden="true"
                      className="ml-3 h-5 w-5 shrink-0"
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <button
        className="vybe-primary w-[60%] max-w-[400px] h-[50px] px-[10px] py-[5px] rounded-2xl cursor-pointer font-semibold"
        onClick={handleEditProfile}
      >
        {loading ? <ClipLoader size={30} color="black" /> : "Save Changes"}
      </button>
    </div>
  );
};

export default EditProfile;
