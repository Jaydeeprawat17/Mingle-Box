import React from "react";
import { SiWechat } from "react-icons/si";

const Logo = () => {
  return (
    <div
      className="text-blue-600 text-2xl font-bold border-b border-gray-200
        flex gap-2 mb-4 p-4
        "
    >
      <SiWechat /> MingleBox
    </div>
  );
};

export default Logo;
