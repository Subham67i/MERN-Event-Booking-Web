
import * as userAction from "./userAction"

export const usersFeatureKey = "user"


let initialState = {
    loading : false,
    errorMessage : '',
    token : '',
    user: {},
    isAuthenticate : false
};
 export const reducer = (state = initialState , action) => {
   let {type , payload} = action;
   switch(type){
    case userAction.REGISTER_USER_REQUEST :
        return {
            ...state,
            loading : true
        }
     case userAction.REGISTER_USER_SUCCESS :
        return {
            ...state,
            loading : false
        }
     case userAction.REGISTER_USER_FAILURE :
        return {
            ...state,
            loading : false,
            errorMessage : payload
        }
     case userAction.LOGIN_USER_REQUEST :
        return {
            ...state,
            loading : true
        }
     case userAction.LOGIN_USER_SUCCESS :
        return {
            ...state,
            loading : false,
            token : payload.token,
            user : payload.user,
            isAuthenticate : true
        }
     case userAction.LOGIN_USER_REQUEST :
        return {
            ...state,
            loading : false,
              errorMessage : '',
               token : '',
                 user: {},
               isAuthenticate : false

        } 
    default : return state;
   }
 }