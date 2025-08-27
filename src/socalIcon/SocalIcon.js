import React from "react";
import { FaInstagram, FaGoogle, FaXTwitter } from "react-icons/fa6"; // X (Twitter) icon

function SocialIcons() {
  return (
    <div className="container text-center my-4">
      <h4>Follow Us</h4>
      <div className="d-flex justify-content-center gap-3 mt-5">
        {/* Instagram */}
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{
            background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
            color: "white",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaInstagram size={24} />
        </a>

        {/* Google */}
        <a
          href="https://www.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{
            background: "white",
            border: "1px solid #ddd",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaGoogle size={24} style={{ color: "#DB4437" }} />
        </a>

        {/* X (Twitter) */}
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{
            background: "black",
            color: "white",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaXTwitter size={24} />
        </a>
      </div>
    </div>
  );
}

export default SocialIcons;
