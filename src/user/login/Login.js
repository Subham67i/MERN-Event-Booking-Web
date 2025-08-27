import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import * as alertActions from "../../redux/aleart/aleartAction"
import * as userAction from "../../redux/users/userAction"
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { motion } from "framer-motion";

const Login = () => {

  let dispatch = useDispatch()
  let navigat = useNavigate()

    const [user, setUser] = useState({
        email: "",
        password: ""
    })

      const [userError, setUserError] = useState({
           emailError: "",
        passwordError: ""
      }); 
      
    const validateEmail = (event) => {
        setUser({...user , email : event.target.value})
          let regExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if(!regExp.test(event.target.value)){
              setUserError({...userError , emailError:"Enter a proper Email"})
          }else{
              setUserError({...userError, emailError : " "})
          }
    }

    const validatePassword = (event) => {
        setUser({...user, password : event.target.value})
        let regExp = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        if(!regExp.test(event.target.value)){
            setUserError({...userError , passwordError : "Please enter valid password"})
        }else{
          setUserError({...userError , passwordError : " "})
        }
    }

    // const handleChange = (e) => {
    //    const { name, value } = e.target;
    //     setFormData({
    //         ...user, [name]: value
    //     })
    // }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const {email , password } = user
              if( email !== '' && password !== ''){
                // dispatch(userAction.loginUser(user , navigat))
                // console.log(user);
                 localStorage.getItem("user")
                 dispatch(alertActions.setAlert({ message: 'Login Successfully ', color: 'success' }));
                 toast.success("Login Successfully")
                 navigat("/")
              }else{
              dispatch(alertActions.setAlert({ message: 'Please fill all the fields', color: 'danger' }));
       
              }
          
    //     const { email , password} = user;

    //     if( email === " " || password === ""){
    //         return alert("please fill the all field")
    //     }

    //       try {
    //  const res =  await axios.post('http://127.0.0.1:5000/api/user/login', user, {
    //     withCredentials: true, // for cookie support
    //   });
    //    // ✅ Store token in localStorage if it exists in response
    // if (res.data.token) {
    //   localStorage.setItem("token", res.data.token);
    //   console.log("Token saved:", res.data.token);
    // }
    //   setSuccess('User Login successfully!'); 
    //   setUser({ email: '', password: '' });
    // } catch (err) {
    //   console.error(err);
    //   if (err.response && err.response.data && err.response.data.errors) {
    //     setError(err.response.data.errors[0].msg);
    //   } else {
    //     setError('Login failed. Please try again.');
    //   }
    // }
    

    }
    return (
   <>
        <section className="vh-100 bg-light d-flex align-items-center">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="card shadow-lg rounded-4">
                            <div className="card-body p-4">
                                <h3 className="text-center mb-4">Login</h3>

                                <form action="" method='post' onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                            <label htmlFor="email" className="form-label">Email address</label>
                                            <input
                                                type="email"
                                                 className={`form-control ${userError.emailError.length > 0 ? "" : ""}`}
                                                id="email"
                                                name='email'
                                                value={user.email}
                                                onChange={validateEmail}
                                                placeholder="Enter email"
                                            />
                                              {userError.emailError.length > 0 ? <small className='text-danger'>{userError.emailError}</small> 
                                            : ""}
                                        </div>

                                    <div className="mb-3">
                                        <label htmlFor="password" className="form-label">Password</label>
                                        <input
                                            type="password"
                                            className={`form-control ${userError.passwordError.length > 0  ? "" : "" }`}
                                            id="password"
                                            name='password'
                                            value={user.password}
                                            onChange={validatePassword}
                                            placeholder="Enter password"
                                        />
                                         {userError.emailError.length > 0 ? <small className='text-danger'>{userError.passwordError}</small> 
                                            : ""}
                                    </div>

                                    <div className="d-grid mb-3">
                                        <button type="submit" className="btn btn-success">Login</button>
                                    </div>

                                    <p className="text-center text-muted">
                                        Don't have an account? <Link to="/users/register">Register Here</Link>
                                    </p>
                                </form>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
       <div>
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

        </>
    );
};

export default Login;
