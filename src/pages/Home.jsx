import React from "react";
import LeftHome from "../components/LeftHome";
import Feed from "../components/Feed";
import RightHome from "../components/RightHome";

const Home = () => {
  return (
    <div className="vybe-page w-full min-w-0 min-h-screen flex items-start justify-center">
      <LeftHome />
      <Feed />
      <RightHome />
    </div>
  );
};

export default Home;
