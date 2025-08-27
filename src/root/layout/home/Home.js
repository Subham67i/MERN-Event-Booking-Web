import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import bgVideo from "../../../assets/Video/225661_small.mp4";
import bgSendVideo from "../../../assets/Video/8140-207209061_medium.mp4";
import bgThreeVideo from "../../../assets/Video/120450-720880556_medium.mp4";
import bgBeachSideVideo from "../../../assets/Video/176043-854526273_small.mp4";
import Footer from "../footer/Footer";
import SocialIcons from "../../../socalIcon/SocalIcon";

// Reusable animation variants
const textVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  }),
};

function Home() {
  
   const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      {/* --- Section 1 (Always Visible) --- */}
      <section className="landing-page position-relative vh-100 w-100 overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        >
          <source src={bgBeachSideVideo} type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="position-absolute top-0 start-0 w-100 h-100  opacity-50"></div>

        {/* Center Content */}
        <motion.div
          className="position-relative d-flex flex-column justify-content-center align-items-center text-center text-white h-100 z-1 px-3"
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="display-2 "
            variants={textVariants}
            custom={0.2}
          >
            Event Booking Web
          </motion.h1>
          <motion.p className="lead mt-3" variants={textVariants} custom={0.6}>
            Book your events easily and quickly.
          </motion.p>
          <motion.div whileHover={{ scale: 1.1 }}>
             <Link
                  to="/events/booking"
                  className="btn btn-outline-light btn-lg mt-4"
                >
                 Book Now
                </Link>
                <SocialIcons/>
          </motion.div>
        </motion.div>
      </section>

      {/* ✅ Show Section 2 and 3 only if user is logged in */}
     
          {/* --- Section 2 --- */}
          <section className="landing-page position-relative vh-100 w-100 overflow-hidden my-2">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
            >
              <source src={bgThreeVideo} type="video/mp4" />
            </video>
            <div className="position-absolute top-0 start-0 w-100 h-100  opacity-50"></div>

            <motion.div
              className="position-relative d-flex flex-column justify-content-center align-items-center text-center text-white h-100 z-1 px-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.h1
                className="display-3"
                variants={textVariants}
                custom={0.3}
              >
                Discover Free Events
              </motion.h1>
              <motion.p
                className="lead mt-3"
                variants={textVariants}
                custom={0.7}
              >
                Concerts, parties, workshops and more near you.
              </motion.p>
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link
                 to="/events/booking"
                  className="btn btn-outline-light btn-lg mt-4"
                >
                  Explore Free Events
                </Link>
                <SocialIcons/>
              </motion.div>
            </motion.div>
          </section>

          {/* --- Section 3 --- */}
          <section className="landing-page position-relative vh-100 w-100 overflow-hidden my-2">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
            >
              <source src={bgSendVideo} type="video/mp4" />
            </video>
            <div className="position-absolute top-0 start-0 w-100 h-100  opacity-50"></div>

            <motion.div
              className="position-relative d-flex flex-column justify-content-center align-items-center text-center text-white h-100 z-1 px-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.h1
                className="display-3 text-warning fw-bold"
                variants={textVariants}
                custom={0.3}
              >
                Host Your Own Event
              </motion.h1>
              <motion.p
                className="lead mt-3"
                variants={textVariants}
                custom={0.7}
              >
                Create, promote, and manage your events with ease.
              </motion.p>
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link
                 to="/events/booking"
                  className="btn btn-success btn-lg mt-4"
                >
                  Start Hosting
                </Link>
                <SocialIcons/>
              </motion.div>
            </motion.div>
          </section>

       {/* --- Section 3 --- */}
          <section className="landing-page position-relative vh-100 w-100 overflow-hidden my-2">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
            >
              <source src={bgVideo} type="video/mp4" />
            </video>
            <div className="position-absolute top-0 start-0 w-100 h-100  opacity-50"></div>

            <motion.div
              className="position-relative d-flex flex-column justify-content-center align-items-center text-center text-white h-100 z-1 px-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.h1
                className="display-3"
                variants={textVariants}
                custom={0.3}
              >
                Discover Free Events
              </motion.h1>
              <motion.p
                className="lead mt-3"
                variants={textVariants}
                custom={0.7}
              >
                Concerts, parties, workshops and more near you.
              </motion.p>
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link
                 to="/events/booking"
                  className="btn btn-outline-light btn-lg mt-4"
                >
                  Explore Free Events
                </Link>
                <SocialIcons/>
              </motion.div>
            </motion.div>
          </section>
      

      <Footer />
    </>
  );
}

export default Home;
