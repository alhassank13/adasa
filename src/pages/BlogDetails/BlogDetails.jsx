import React from "react";
import { useParams } from "react-router-dom";
import apiResponse from "../../response";

export default function BlogDetails() {
  const payload = apiResponse;
  let { slug } = useParams();
  console.log(slug);

  console.log(payload.posts);

  // * find the element
  const element = payload.posts.find((e) => e.slug === slug);

  console.log(element);

  const { id, image, title, excerpt, content, author } = element;

  return (
    <div className="flex flex-col gap-y-5">
      <img src={element.image} alt="" />
      <h1>{title}</h1>
      <p>{excerpt}</p>
      <p>{content}</p>
      <p>{author.name}</p>
    </div>
  );
}
