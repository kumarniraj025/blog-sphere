import React, { useContext } from "react";
import { Context } from "../../main";

const About = () => {
  const { mode } = useContext(Context);
  return (
    <article className={mode === "dark" ? "dark-bg about" : "light-bg about"}>
      <div className="container">
        <h2>About</h2>
        <p>
          At BLOGSPHERE, we believe that every idea matters.
Our platform is built to bring together writers, thinkers, and readers from all walks of life.

✍️ For Writers – Share your thoughts, grow your audience, and leave your mark.
📖 For Readers – Explore inspiring blogs, discover fresh perspectives, and connect with authors.
🤝 For Everyone – A safe, user-friendly, and interactive space to learn, share, and grow.

Join BLOGSPHERE today and be part of a community where stories connect us all.


        </p>
        <p>
         BLOGSPHERE is a full-stack blogging application designed to empower both writers and readers.
Built using React.js, Node.js, Express, and MongoDB, and integrated with Cloudinary for image uploads, BLOGSPHERE ensures a smooth and secure blogging experience.

Key Features:

✨ User authentication & role-based access (Reader/Author)

✍️ Blog creation and management

🖼️ Profile avatars & media uploads

📱 Responsive, modern UI for all devices

BLOGSPHERE reflects my vision of creating a scalable, community-driven platform where creativity and knowledge flow freely.
        </p>
      
      </div>
    </article>
  );
};

export default About;
