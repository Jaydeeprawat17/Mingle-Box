import React from "react";

const Avatar = ({ userId, username, online }) => {
  const colors = [
    "bg-red-200",
    "bg-blue-200",
    "bg-green-200",
    "bg-yellow-200",
    "bg-purple-200",
    "bg-pink-200",
    "bg-orange-200",
    "bg-teal-200",
    "bg-gray-200",
    "bg-indigo-200",
    "bg-lime-200",
    "bg-emerald-200",
    "bg-cyan-200",
    "bg-amber-200",
    "bg-violet-200",
    "bg-fuchsia-200",
    "bg-rose-200",
    "bg-sky-200",
  ];

  const userIdBase16 = parseInt(userId, 16);
  const colorIndex = userIdBase16 % colors.length;
  const avatarColor = colors[colorIndex];
  if (userId === "undefined" || !username) return;

  return (
    <div
      className={
        "h-8 w-8 rounded-full relative flex items-center " + avatarColor
      }
    >
      <div className=" text-center w-full opacity-70">{username[0]}</div>

      {online ? (
        <div
          className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white
        shadow-lg shadow-gray-400 
        "
        ></div>
      ) : (
        <div
          className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-gray-500 border-2 border-white
        shadow-lg shadow-gray-400 
        "
        ></div>
      )}
    </div>
  );
};

export default Avatar;
