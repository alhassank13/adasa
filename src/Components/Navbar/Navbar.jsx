import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const navLinks = [
    {
      name: "الرئيسية",
      path: "/",
    },
    {
      name: "المدونة",
      path: "/blog",
    },
    {
      name: "من نحن",
      path: "/aboutus",
    },
  ];

  return (
    <>
      <nav className="fixed-top bg-[#161616] ">
        <div className="container py-5">
          <div className="flex-space-between">
            <div>
              <h1>عدسة</h1>
              <h2>عالم التصوير</h2>
            </div>
            <ul className="flex-space-between gap-x-5 text-gray-400">
              {navLinks.map((link, index) => {
                return (
                  <li key={index}>
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `hover:text-white ${isActive ? "active" : ""}`
                      }
                    >
                      {" "}
                      {link.name}{" "}
                    </NavLink>
                  </li>
                );
              })}
            </ul>

            <button className="bg-orange-400 px-5 py-3 rounded-full ">
              ابدأ القراءة
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
