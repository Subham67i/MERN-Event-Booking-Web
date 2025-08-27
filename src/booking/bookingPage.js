import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const BookingPage = () => {

  const [user , setUser]  = useState(null)


  useEffect(()=>{
    const storedUser  = JSON.parse(localStorage.getItem("user"))
    setUser(storedUser)
  },[])
   

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);

    // ⏳ simulate payment processing
    setTimeout(() => {
      setLoading(false);
      navigate("/events/confirmation"); // redirect to success page
    }, 2000);
  };

  return (
   <>
   {user ? (
    <>
     <motion.div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "linear-gradient(135deg, #667eea, #764ba2)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="shadow-lg rounded-4 bg-white p-4"
        style={{ width: "400px" }}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-center mb-3">💳 Secure Checkout</h3>
        <p className="text-muted text-center">Pay securely with card</p>

        <form onSubmit={handlePayment}>
          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label fw-bold">Full Name</label>
            <input type="text" className="form-control" placeholder="John Doe" required />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input type="email" className="form-control" placeholder="john@example.com" required />
          </div>

          {/* Card Number */}
          <div className="mb-3">
            <label className="form-label fw-bold">Card Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="4242 4242 4242 4242"
              required
            />
          </div>

          {/* Expiry & CVC inline (like Stripe UI) */}
          <div className="d-flex gap-3 mb-3">
            <div className="flex-fill">
              <label className="form-label fw-bold">Expiry</label>
              <input type="text" className="form-control" placeholder="MM/YY" required />
            </div>
            <div className="flex-fill">
              <label className="form-label fw-bold">CVC</label>
              <input type="text" className="form-control" placeholder="123" required />
            </div>
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
          >
            {loading ? "Processing..." : "Pay & Book"}
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
    </>
   ) : (
<>
   <div className="container text-center p-5">
       <h2>Unauthorized</h2>
          <p>You must register or login to Booking an events.</p>

      <div className="mt-4">
        <Link to="/users/register" className="btn btn-success mx-2">
          Register
        </Link>
        <Link to="/users/login" className="btn btn-primary mx-2">
          Login
        </Link>
        <div className="mt-4">
            <Link to="/" className="btn btn-primary mx-2">
          Back to home Page
        </Link>
        </div>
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
</>
   )}
   </>
  );
};

export default BookingPage;
