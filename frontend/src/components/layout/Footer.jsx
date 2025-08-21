import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AiFillInstagram, AiFillYoutube, AiFillLinkedin } from "react-icons/ai";
import { FaGitSquare } from "react-icons/fa";
import { Context } from "../../main";

const Footer = () => {
  const isDashboard = useLocation("http://localhost:5173/dashboard");
  const { mode, setMode } = useContext(Context);

  return (
    <footer
      className={
        isDashboard.pathname === "/dashboard"
          ? "hideFooter"
          : mode === "light"
          ? "light-footer"
          : "dark-footer"
      }
    >
      <div className="container">
        <div className="about">
          <h3>About</h3>
          <p>
            Welcome to BLOGSPHERE – your space to read, write, and connect through blogs.
Our mission is simple: to give every voice a platform and every reader a story worth exploring.

🌍 In BLOGSPHERE, authors can share ideas, experiences, and creativity with just a few clicks, while readers enjoy a diverse world of content at their fingertips.

With a clean design, secure authentication, and profile customization, BLOGSPHERE makes blogging simple, engaging, and fun.

Whether you’re here to write your own story or discover someone else’s, BLOGSPHERE is the place where ideas come alive.
          </p>
          <p>
            <span>Email:</span>nk@gmail.com
          </p>
          <p>
            <span>Phone:</span>7355902869
          </p>
        </div>
        <div className="quick_links">
          <h3>Quick Links</h3>
          <ul>
            <Link to={"/"}>Home</Link>
            <Link to={"/blogs"}>Blogs</Link>
            <Link to={"/about"}>About</Link>
            <Link to={"/dashboard"}>Dashboard</Link>
          </ul>
        </div>
        <div className="categories">
          <h3>Categories</h3>
          <ul>
            <li>Lifestyle</li>
            <li>Technology</li>
            <li>Sports</li>
            <li>Travel</li>
            <li>Business</li>
            <li>Economy</li>
          </ul>
        </div>
        <div className="news_letter">
          <div>
            <h3>Weekly Newletter</h3>
            <p>Get blog articles and offer via email</p>
          </div>
          <div>
            <input type="text" placeholder={`Your Email`} />
            <button>Subscribe</button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="logo">BLOG <span>SPHERE</span></div>
        <div className="links">
          
          <Link to={"https://github.com/kumarniraj025"} target="_blank">
            <FaGitSquare />
          </Link>
         
          <Link to={"https://in.linkedin.com/in/niraj-kumar-3bbb15322 "} target="_blank">
            <AiFillLinkedin />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
