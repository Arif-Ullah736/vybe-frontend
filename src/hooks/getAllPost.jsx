import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setPostData } from "../redux/postSlice";

const useGetAllPost = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);
  const userId = userData?._id;

  useEffect(() => {
    dispatch(setPostData([]));

    if (!userId) {
      return;
    }

    const fetchPost = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/v1/post/getAllPosts`,
          {
            withCredentials: true,
          },
        );
        console.log("all post api is called", result.data);
        dispatch(setPostData(result.data.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchPost();
  }, [dispatch, userId]);
};

export default useGetAllPost;
