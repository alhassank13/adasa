import React, { useState } from "react";
import apiResponse from "../../response";
import Posts from "../../Components/Posts/Posts";
import { Link } from "react-router-dom";

function Blog() {
  const payload = apiResponse;

  const [categories, setCategories] = useState("all");
  const filteredPosts =
    categories === "all"
      ? payload.posts
      : payload.posts.filter((post) => post.category === categories);

  return (
    <>
      <h2 className="text-5xl mb-10">Blog</h2>
      <ul className="flex-space-between gap-x-2 mb-4 ">
        <li
          className={`cursor-pointer ${categories === "all" ? "active" : ""}`}
          onClick={() => setCategories("all")}
        >
          جميع المقالات
        </li>
        {payload.categories.map((category) => {
          return (
            <li
              className={`cursor-pointer ${categories === category.name ? "active" : ""}`}
              key={category.name}
              onClick={() => {
                setCategories(category.name);
              }}
            >
              {category.name}
            </li>
          );
        })}
      </ul>
      <div className="row">
        {/* {payload.posts.map((post) => { */}
        {filteredPosts.map((post) => {
          return (
            // <div className="card" key={post.id}>
            //   <img src={post.image} alt="Avatar" />
            //   <div className="container">
            //     <h4>
            //       <b>{post.title}</b>
            //     </h4>
            //     <p>{post.description}</p>
            //     <p>{post.excerpt}</p>
            //   </div>
            // </div>
            <div key={post.id} className="w-full md:w-1/3 lg:w-1/4 m-2 ">
              <Link to={`/blog/${post.slug}`}>
                <Posts post={post} />
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Blog;
