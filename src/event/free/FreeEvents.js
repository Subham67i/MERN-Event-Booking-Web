import React from "react";
import { motion } from "framer-motion"; // 👈 import
import "@fortawesome/fontawesome-free/css/all.min.css";
import freeEventImg from "../../assets/image/music_vibes-wallpaper-1920x1080.jpg";
import photoEventImg from "../../assets/image/girl_with_the_camera-wallpaper-1920x1200.jpg";
import nightFreeEvent from "../../assets/image/music_concert-wallpaper-1920x1080.jpg";
import Footer from "../../root/layout/footer/Footer";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const FreeEvents = () => {
  return (
    <>
      {/* 🎵 Music Festival */}
      <motion.div
        className="container my-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={cardVariants}
      >
        <div className="card shadow-lg border-0">
          <div className="row g-0 align-items-center">
            {/* Image Left */}
            <div className="col-md-6">
              <motion.img
                src={freeEventImg}
                alt="Event"
                className="img-fluid rounded-start"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                style={{
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "8px"
                }}
              />
            </div>

            {/* Text Right */}
            <div className="col-md-6 p-4">
              <h2 className="card-title mb-3">
                <i className="fas fa-calendar-alt me-2 text-primary"></i>
                Music Festival 2025
              </h2>
              <p className="card-text text-muted">
                Join us for an unforgettable night filled with music, lights, and
                entertainment. Bring your friends and enjoy the vibe!
              </p>
              <p className="mb-1">
                <i className="fas fa-clock me-2 text-success"></i>
                15th August 2025
              </p>
              <p>
                <i className="fas fa-map-marker-alt me-2 text-danger"></i>
                Central Park, New York
              </p>
              <p>
                <i className="fas fa-tag me-2 text-warning"></i>
                Free Event
              </p>
              <motion.a
                href="/events/free"
                className="btn btn-primary btn-lg mt-3"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-ticket-alt me-2"></i> Book Event
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 📸 Photography Event */}
      <motion.div
        className="container my-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={cardVariants}
      >
        <div className="card shadow-lg border-0">
          <div className="row g-0 align-items-center">
            {/* Image Left */}
            <div className="col-md-6">
              <motion.img
                src={photoEventImg}
                alt="Event"
                className="img-fluid rounded-start"
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}

                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "8px"
                }}
              />
            </div>

            {/* Text Right */}
            <div className="col-md-6 p-4">
              <h2 className="card-title mb-3">
                <i className="fas fa-calendar-alt me-2 text-primary"></i>
                Photography Walk Festival 2025
              </h2>
              <p className="card-text text-muted">
                Explore the streets, capture moments, and join photography lovers in
                a unique walk festival 📷
              </p>
              <p className="mb-1">
                <i className="fas fa-clock me-2 text-success"></i>
                15th August 2025
              </p>
              <p>
                <i className="fas fa-map-marker-alt me-2 text-danger"></i>
                Central Park, New York
              </p>
              <p>
                <i className="fas fa-tag me-2 text-warning"></i>
                Free Event
              </p>
              <motion.a
                href="/events/free"
                className="btn btn-primary btn-lg mt-3"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-ticket-alt me-2"></i> Book Event
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 🌙 Cultural Night */}
      <motion.div
        className="container my-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={cardVariants}
      >
        <div className="card shadow-lg border-0">
          <div className="row g-0 align-items-center">
            {/* Image Left */}
            <div className="col-md-6">
              <motion.img
                src={nightFreeEvent}
                alt="Event"
                className="img-fluid rounded-start"
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                style={{
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "8px"
                }}
              />
            </div>

            {/* Text Right */}
            <div className="col-md-6 p-4">
              <h2 className="card-title mb-3">
                <i className="fas fa-calendar-alt me-2 text-primary"></i>
                Cultural Night Festival 2025
              </h2>
              <p className="card-text text-muted">
                Enjoy folk music, traditional dances 🪘, and an evening of vibrant
                culture under the stars ✨
              </p>
              <p className="mb-1">
                <i className="fas fa-clock me-2 text-success"></i>
                15th August 2025
              </p>
              <p>
                <i className="fas fa-map-marker-alt me-2 text-danger"></i>
                Central Park, New York
              </p>
              <p>
                <i className="fas fa-tag me-2 text-warning"></i>
                Free Event
              </p>
              <motion.a
                href="/events/free"
                className="btn btn-primary btn-lg mt-3"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-ticket-alt me-2"></i> Book Event
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>

      <Footer />
    </>

  );
};

export default FreeEvents;
