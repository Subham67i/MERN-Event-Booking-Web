
import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './root/layout/navbar/Navbar';
import Home from './root/layout/home/Home';
import FreeEvents from './event/free/FreeEvents';
import ProEvents from './event/pro/ProEvents';
import UploadEvents from './event/upload/UploadEvents';
import Login from './user/login/Login';
import Register from './user/register/Register';
import Aleart from './root/utils/alert/Aleart';
import BookingPage from './booking/bookingPage';
import Confirmation from './booking/conformation';
import ConfirmationUpload from './booking/conformationUpload';
import UserProfile from './user/userDetails/UserProfile';
// import Test from './components/test';


function App() {
  return (
    <div>
        {/* <Test/> */}
      <Router>
        <Navbar />
        <Aleart/>
        <Routes>
          <Route path='/' Component={Home} />
          <Route path='/events/free' Component={FreeEvents} />
          <Route path='/events/pro' Component={ProEvents} />
          <Route path='/events/upload' Component={UploadEvents} />
          <Route path='/users/login' Component={Login} />
          <Route path='/users/register' Component={Register} />
          <Route path='/events/booking' Component={BookingPage} />
           <Route path='/events/confirmation' Component={Confirmation} />
             <Route path='/events/confirmationUpload' Component={ConfirmationUpload} />
             <Route path='/users/profile' Component={UserProfile} />

        </Routes>
      </Router>
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />

    </div>
  );
}

export default App;
