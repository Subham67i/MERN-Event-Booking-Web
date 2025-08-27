import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ConfirmationUpload = () => {
  return (
    <motion.div
      className="container text-center p-5"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <h2>✅Upload Your Event Confirmed!</h2>
      <p>Thank you for Uploading . Check your email for event details.</p>
      <Link to="/events/free" className="btn btn-success mt-3">
        Back to Events
      </Link>
    </motion.div>
  );
};

export default ConfirmationUpload;
