import React, { useEffect, useState } from "react";
// import axios from 'axios'
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../../root/layout/footer/Footer";
import { Link, useNavigate } from "react-router-dom";

const UploadEvents = () => {

   const [user, setUser] = useState(null);
   const [loader , setLoader] = useState(false)

  useEffect(() => {
    // Example: get user from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const navigate = useNavigate()

  const [eventData, setEventData] = useState({
    name: "",
    image: null,
    type: "Free",
    date: "",
    price: "",
    info: ""
  });

  const [error , setError] = useState('')
  const [success , setSuccess] = useState('')

  // Handle text, select, date, number, textarea inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData({ ...eventData, [name]: value });
  };

  // Handle file input separately
  const handleFileChange = (e) => {
    setEventData({ ...eventData, image: e.target.files[0] });
  };

  // Submit form
  const handleSubmit =  (e) => {
    e.preventDefault();
    setLoader(true)
     // Convert to FormData
  // const formData = new FormData();
  // formData.append("name", eventData.name);
  // formData.append("image", eventData.image); // File object
  // formData.append("type", eventData.type);
  // formData.append("date", eventData.date);
  // formData.append("price", eventData.price);
  // formData.append("info", eventData.info);

  console.log('event',eventData);

   
  setTimeout(() => {
      setLoader(false);
      navigate("/events/confirmationUpload");
    }, 4000);

  

    // try{
    // await axios.post("http://127.0.0.1:5000/api/event/upload", formData, {
    //   withCredentials: true,
    //   headers: {
    //     "Content-Type": "multipart/form-data",
    //     Authorization: `Bearer ${localStorage.getItem("token")}` // if auth required
    //   }
    // })
    // setSuccess("Event Upload Successfully!")
    // setEventData({
    //    name: "",
    // image: null,
    // type: "Free",
    // date: "",
    // price: "",  
    // info: ""
    // })

    // } catch(error){
    //    console.error(error);
    //      setError('Registration failed. Please try again.'); 
    // }

  };



  return (
    <>
  
    {user ? (
      <>
         <div
    className="container-fluid py-5"
   style={{
  background: "radial-gradient(circle, rgba(238,174,202,0.8) 0%, rgba(148,187,233,0.8) 100%)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  minHeight: "100vh"
}}

  >
    <div className="container my-5">
      {/* <motion.h2
        className="mb-4"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80 }}
      >
        Upload Event
      </motion.h2> */}

       {/* Loader */}
              {loader && (
                <div className="text-center mb-3">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Uploading...</span>
                  </div>
                  <p>Uploading your event...</p>
                </div>
              )}

      {/* Alerts with smooth animations */}
      <AnimatePresence>
        {error && (
        
          <motion.div
            className="alert alert-danger"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {error}
          </motion.div>
        )}
        {success && (
          <motion.div
            className="alert alert-success"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {success}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form Animation */}
     {!loader && (

        <>
         <motion.h2
        className="mb-4"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80 }}
      >
        Upload Event
      </motion.h2>
       <motion.form
        onSubmit={handleSubmit}
        className="card p-4 shadow-lg"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Event Name */}
        <div className="mb-3">
          <label className="form-label">Event Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={eventData.name}
            onChange={handleChange}
            placeholder="Enter event name"
            required
          />
        </div>

        {/* Image Upload */}
        <div className="mb-3">
          <label className="form-label">Event Image</label>
          <input
            type="file"
            className="form-control"
            name="image"
            onChange={handleFileChange}
          />
        </div>

        {/* Event Type */}
        <div className="mb-3">
          <label className="form-label">Event Type</label>
          <select
            className="form-select"
            name="type"
            value={eventData.type}
            onChange={handleChange}
          >
            <option value="Free">Free</option>
            <option value="Pro">Pro</option>
          </select>
        </div>

        {/* Date */}
        <div className="mb-3">
          <label className="form-label">Event Date</label>
          <input
            type="date"
            className="form-control"
            name="date"
            value={eventData.date}
            onChange={handleChange}
            required
          />
        </div>

        {/* Price (only if Pro) */}
        {eventData.type === "Pro" && (
          <div className="mb-3">
            <label className="form-label">Event Price</label>
            <input
              type="number"
              className="form-control"
              name="price"
              value={eventData.price}
              onChange={handleChange}
              placeholder="Enter price"
              required
            />
          </div>
        )}

        {/* Info */}
        <div className="mb-3">
          <label className="form-label">Event Info</label>
          <textarea
            className="form-control"
            name="info"
            rows="3"
            value={eventData.info}
            onChange={handleChange}
            placeholder="Enter event details"
            required
          ></textarea>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          className="btn  btn-primary"
          
        >
          🚀 Upload Event
        </motion.button>
      </motion.form>
    </> )}
    </div>
    </div> 
     <Footer/>
      </>
    ) : (
    <>
      <div className="container text-center p-5">
       <h2>Unauthorized</h2>
          <p>You must register or login to upload events.</p>

      <div className="mt-4">
        <Link to="/users/register" className="btn btn-success mx-2">
          Register
        </Link>
        <Link to="/users/login" className="btn btn-primary mx-2">
          Login
        </Link>
      </div>
    </div>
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

    </>)}
   
    </>
  );
};

export default UploadEvents;
