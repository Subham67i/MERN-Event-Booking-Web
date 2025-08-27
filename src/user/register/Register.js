import React, { useState } from 'react';
import { Link ,  useNavigate } from 'react-router-dom';
import * as alertActions from "../../redux/aleart/aleartAction"
import * as userAction from "../../redux/users/userAction"
import { useDispatch } from 'react-redux';
import { toast } from "react-toastify";

const Register = () => {

    let dispatch = useDispatch();
    let navigate =  useNavigate()

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: ""
    })

    const [userError, setUserError] = useState({
        nameError: "",
        emailError: "",
        passwordError: ""
    });

    const validateUsername = (event) => {
        setUser({ ...user, name: event.target.value })
        let regExp = /^[a-zA-Z0-9]{4,15}$/;
        if (!regExp.test(event.target.value)) {
            setUserError({ ...userError, nameError: "Enter a proper Username " })
        } else {
            setUserError({ ...userError, nameError: "" })
        }
    }

    // let emailRegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validateEmail = (event) => {
        setUser({ ...user, email: event.target.value })
        let regExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regExp.test(event.target.value)) {
            setUserError({ ...userError, emailError: "Enter a proper Email " })
        } else {
            setUserError({ ...userError, emailError: "" })
        }
    }
    //let passwordRegExp = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    const validatePassword = (event) => {
        setUser({ ...user, password: event.target.value })
        let regExp = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        if (!regExp.test(event.target.value)) {
            setUserError({ ...userError, passwordError: "uppercase, lowercase, number, special char, 8+ " })
        } else {
            setUserError({ ...userError, passwordError: "" })
        }
    }



    // const handleChange = (e) => {
    //     const { name, value } = e.target
    //     setUser({
    //         ...user, [name]: value
    //     })
    // }

    const handleRegister = async (e) => {
        e.preventDefault();
        const { name, email, password } = user
        if (name !== '' && email !== '' && password !== '') {
            console.log(user);
            // dispatch(userAction.registerUser({ user, navigate }));
            
            localStorage.setItem("user", JSON.stringify(user))
             toast.success(" Registered successfully!");

            // dispatch(alertActions.setAlert({ message: 'Register Successfully ', color: 'success' }));

           setTimeout(()=>{
               navigate("/events/free")
           },1000)

        } else {
            dispatch(alertActions.setAlert({ message: 'Please fill all the fields', color: 'danger' }));

        }

    }

    return (
        <>
            <section className="vh-100 bg-light d-flex align-items-center">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-6 col-lg-5">
                            <div className="card shadow-lg rounded-4">
                                <div className="card-body p-4">
                                    <h3 className="text-center mb-4">Register</h3>

                                    <form action="" method='post' onSubmit={handleRegister} >
                                        <div className="mb-3">
                                            <label htmlFor="name" className="form-label">Full Name</label>
                                            <input
                                                type="text"
                                                className={`form-control ${userError.nameError.length > 0 ? "is-invalid" : ""}`}
                                                id="name"
                                                name='name'
                                                value={user.name}
                                                onChange={validateUsername}
                                                placeholder="Enter full name"
                                            />
                                            {userError.nameError.length > 0 ? <small className='text-danger'>{userError.nameError}</small>
                                                : ""}
                                        </div>

                                        <div className="mb-3">
                                            <label htmlFor="email" className="form-label">Email address</label>
                                            <input
                                                type="email"
                                                className={`form-control ${userError.emailError.length > 0 ? "is-invalid" : ""}`}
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
                                                className={`form-control ${userError.passwordError.length > 0 ? "is-invalid" : ""}`}
                                                id="password"
                                                name='password'
                                                value={user.password}
                                                onChange={validatePassword}
                                                placeholder="Enter password"
                                            />
                                            {userError.passwordError.length > 0 ? <small className='text-danger'>{userError.passwordError}</small>
                                                : ""}
                                        </div>

                                        <div className="d-grid mb-3">
                                            <button type="submit" className="btn btn-success">Register</button>
                                        </div>

                                        <p className="text-center text-muted">
                                            Already have an account? <Link to="/users/login">Login here</Link>
                                        </p>
                                    </form>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Register;
