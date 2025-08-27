import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const UserProfile = () => {
  const [user, setUser] = useState(null);

  // Fetch user details from localStorage when component loads
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser)); // Convert string → object
    }
  }, []);

  const handleLogin = () => {
    const loginUser = {
      name: "John Doe",
      email: "john@example.com",
    };
    localStorage.setItem("user", JSON.stringify(loginUser));
    setUser(loginUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div className="container mt-5 text-center">
      {user ? (
        <motion.div
          className="p-4 position-relative rounded-3"
          style={{ backgroundColor: "rgba(240, 248, 255, 0.8)" }} // light soft background
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.h3
            className="text-primary mb-3"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            👤 User Profile
          </motion.h3>

          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>

          {/* Animated Logout Button (Bottom-Center) */}
          <motion.button
            className="btn btn-danger btn-sm position-absolute bottom-0 start-50 translate-middle-x mb-2 px-3 py-1"
            style={{ fontSize: "0.8rem", width: "auto" }}
            onClick={handleLogout}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Logout
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <p>No user logged in</p>
          <motion.button
            className="btn btn-primary btn-sm mt-2"
            style={{ fontSize: "0.8rem", width: "auto" }}
            onClick={handleLogin}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Login User
          </motion.button>
        </motion.div>
      )}

      {/* Animated Wave Background */}
      <motion.div
        className="position-absolute bottom-0 start-0 w-100"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ zIndex: -1 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          width="100%"
          height="150"
        >
          <motion.path
            fill="url(#grad)"
            fillOpacity="1"
            d="M0,64L60,101.3C120,139,240,213,360,218.7C480,224,600,160,720,128C840,96,960,96,1080,117.3C1200,139,1320,181,1380,202.7L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6a11cb" />
              <stop offset="100%" stopColor="#2575fc" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
};

export default UserProfile;
