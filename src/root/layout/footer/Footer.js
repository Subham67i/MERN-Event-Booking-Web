import React from "react";
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css"; // Import icons

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center text-white py-3 mt-auto"
      style={{ backgroundColor: "rgba(23, 43, 63, 0.9)" }}
    >
      <div className="container">
        {/* Copyright */}
        <p className="mb-1">
          &copy; {new Date().getFullYear()}{" "}
          <span className="fw-bold">EventBooking</span>. All Rights Reserved.
        </p>

        {/* Social Icons */}
        <div className="my-3">
          <motion.a
            whileHover={{ scale: 1.2, color: "#E1306C" }}
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="text-white mx-2 fs-4"
          >
            <i className="fab fa-instagram"></i>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: "#1877F2" }}
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="text-white mx-2 fs-4"
          >
            <i className="fab fa-facebook"></i>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: "#25D366" }}
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noreferrer"
            className="text-white mx-2 fs-4"
          >
            <i className="fab fa-whatsapp"></i>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: "#1DA1F2" }}
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="text-white mx-2 fs-4"
          >
            <i className="fab fa-twitter"></i>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: "#DB4437" }}
            href="https://google.com"
            target="_blank"
            rel="noreferrer"
            className="text-white mx-2 fs-4"
          >
            <i className="fab fa-google"></i>
          </motion.a>
        </div>

        {/* Links */}
        <small>
          <motion.a
            whileHover={{ scale: 1.1, color: "#FFD700" }}
            href="/privacy"
            className="text-decoration-none text-warning mx-2"
          >
            Privacy Policy
          </motion.a>
          |
          <motion.a
            whileHover={{ scale: 1.1, color: "#FFD700" }}
            href="/terms"
            className="text-decoration-none text-warning mx-2"
          >
            Terms & Conditions
          </motion.a>
        </small>
      </div>
    </motion.footer>
  );
}

export default Footer;
