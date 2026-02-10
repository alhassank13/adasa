import React from "react";

export default function Posts({ post }) {
  const { id, image, title, excerpt, author, readTime, date } = post;
  return (
    <>
      <div className=" group rounded-3xl bg-[#161616] transition   ">
        <div className="img">
          <img className="rounded-t-2xl" src={image} alt="" />
        </div>
        <div className="p-3">
          <div className="flex justify-between p-3">
            <span className="text-slate-500 text-xs">{readTime}</span>
            <span className="text-slate-500 text-xs">{date}</span>
          </div>
          <h5 className="group-hover:text-orange-500">{title}</h5>
        </div>
      </div>
    </>
  );
}
