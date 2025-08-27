import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { motion } from "framer-motion"; // ✅ Import Framer Motion
import proEventImg from "../../assets/image/juan-manuel-nunez-mendez-EIo0V6oZJtQ-unsplash.jpg";
import Footer from "../../root/layout/footer/Footer";
import secondImagePro from "../../assets/image/audience-1853662_1920.jpg"
import { Link } from "react-router-dom";


const ProEvents = () => {
   
   const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
    {
      user ? (
        <>
        <motion.div
  className="container my-5"
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  <motion.div
    className="card shadow-lg border-0"
    initial={{ scale: 0.9 }}
    animate={{ scale: 1 }}
    transition={{ duration: 0.5 }}
  >
    <div className="row align-items-center g-0">
      
      {/* Left Side - Event Details */}
      <motion.div
        className="col-md-6 p-4"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h2 className="card-title mb-3">
          <i className="fas fa-calendar-check me-2 text-primary"></i>
          Tech Conference 2025
        </h2>

        <p className="card-text text-muted">
          Join industry leaders and tech enthusiasts for an insightful
          conference filled with keynote speeches, panel discussions,
          and networking opportunities.
        </p>

        <motion.p
          className="mb-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <i className="fas fa-clock me-2 text-success"></i>
          20th September 2025
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <i className="fas fa-map-marker-alt me-2 text-danger"></i>
          Grand Convention Center, San Francisco
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <i className="fas fa-dollar-sign me-2 text-warning"></i>
          ₹499 / $50 Entry
        </motion.p>

        {/* Button */}
        <motion.a
          href="/events/pro"
          className="btn btn-success btn-lg mt-3"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <i className="fas fa-ticket-alt me-2"></i> Book Now
        </motion.a>
      </motion.div>

      {/* Right Side - Event Image */}
      <motion.div
        className="col-md-6 text-center p-3"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <motion.img
          src={proEventImg}
          alt="Pro Event"
          whileHover={{ scale: 1.05, rotate: 2 }}
          transition={{ type: "spring", stiffness: 300 }}
          style={{
            width: "100%",
            maxWidth: "450px",
            height: "auto",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
            borderRadius: "8px"
          }}
        />
      </motion.div>

    </div>
  </motion.div>
</motion.div>


     <motion.div
  className="container my-5"
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  <motion.div
    className="card shadow-lg border-0"
    initial={{ scale: 0.9 }}
    animate={{ scale: 1 }}
    transition={{ duration: 0.5 }}
  >
    <div className="row align-items-center g-0">
      
      {/* Left Side - Event Details */}
      <motion.div
        className="col-md-6 p-4"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h2 className="card-title mb-3">
          <i className="fas fa-calendar-check me-2 text-primary"></i>
         Neon Nights:  Club Party 2025
        </h2>

        <p className="card-text text-muted">
          An exclusive nightlife experience awaits you — premium music, stunning visuals, and a dance floor that never stops. Celebrate with friends under the neon glow!
        </p>

        <motion.p
          className="mb-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <i className="fas fa-clock me-2 text-success"></i>
          27th September 2025
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <i className="fas fa-map-marker-alt me-2 text-danger"></i>
          Grand Convention Center, San Francisco
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <i className="fas fa-dollar-sign me-2 text-warning"></i>
          ₹799 / $70 Entry
        </motion.p>

        {/* Button */}
        <motion.a
          href="/events/pro"
          className="btn btn-success btn-lg mt-3"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <i className="fas fa-ticket-alt me-2"></i> Book Now
        </motion.a>
      </motion.div>

      {/* Right Side - Event Image */}
      <motion.div
        className="col-md-6 text-center p-3"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <motion.img
          src={secondImagePro}
          alt="Pro Event"
          whileHover={{ scale: 1.05, rotate: 2 }}
          transition={{ type: "spring", stiffness: 300 }}
          style={{
            width: "100%",
            maxWidth: "450px",
            height: "auto",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
            borderRadius: "8px"
          }}
        />
      </motion.div>

    </div>
  </motion.div>
</motion.div>
  <Footer/>
        </>
      ) : (
        <>
            <div className="container text-center p-5">
      <h2>Unauthorized Pro Events</h2>
      <p>Only registered users can see this page.</p>

      <div className="mt-4">
        <Link to="/users/register" className="btn btn-success mx-2">
          Register
        </Link>
        <Link to="/users/login" className="btn btn-primary mx-2">
          Login
        </Link>
      </div>
      
    </div>
      {/* 🔥 Animated Bottom Waves */}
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

        </>
      )
    }



    </>
  );
};

export default ProEvents;
