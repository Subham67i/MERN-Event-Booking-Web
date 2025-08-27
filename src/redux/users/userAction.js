import axios from "axios"
import * as alertActions from "../aleart/aleartAction"
export const REGISTER_USER_REQUEST = 'REGISTER_USER_REQUEST'
export const REGISTER_USER_SUCCESS = 'REGISTER_USER_SUCCESS'
export const REGISTER_USER_FAILURE = 'REGISTER_USER_FAILURE'


export const LOGIN_USER_REQUEST = 'LOGIN_USER_REQUEST'
export const LOGIN_USER_SUCCESS = 'LOGIN_USER_SUCCESS'
export const LOGIN_USER_FAILURE = 'LOGIN_USER_FAILURE'

export const registerUser = ({user ,  navigate }) => {
    return async  (dispatch) => {
         try{
           dispatch({type : REGISTER_USER_REQUEST})
           let dataURL = 'http://127.0.0.1:5000/api/user/register'
           let response = await axios.post(dataURL , user)
           dispatch({type : REGISTER_USER_SUCCESS , payload :response.data})
          //  dispatch(alertActions.setAlert(response.data.msg ,'success'))
           navigate("/users/login")
         }catch(error){
            console.error(error);
                dispatch({
        type: REGISTER_USER_FAILURE,
        payload: error.response?.data?.msg || "Registration failed"
      });
       dispatch(alertActions.setAlert("Registration failed", "danger"));
         }
    }
}

export const loginUser = ({user ,  navigate }) => {
    return async  (dispatch) => {
         try{
           dispatch({type : LOGIN_USER_REQUEST})
           let dataURL = 'http://127.0.0.1:5000/api/user/login'
           let response = await axios.post(dataURL , user)
           dispatch({type : LOGIN_USER_SUCCESS , payload :response.data})
          //  dispatch(alertActions.setAlert(response.data.msg ,'success'))
           navigate("/")
         }catch(error){
            console.error(error);
                dispatch({
        type: LOGIN_USER_FAILURE,
        payload: error.response?.data?.msg || "Registration failed"
      });
       dispatch(alertActions.setAlert("Registration failed", "danger"));
         }
    }
}