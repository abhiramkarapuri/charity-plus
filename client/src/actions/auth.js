import axios from "axios";
import setAuthToken from "../utils/setAuthToken";
import { setAlert } from "./alert";
import {
    REGISTER_SUCCESS,
    REGISTER_FAIL,
    USER_LOADED,
    AUTH_ERROR,
    LOGIN_FAIL,
    LOGIN_SUCCESS,
    LOGOUT,
    CLEAR_PROFILE,
    UPDATE_AVATAR
} from './types';

//load user
export const loadUser = () => async dispatch => {
    if(localStorage.token) {
        setAuthToken(localStorage.token)
    }

    try {
        const res = await axios.get('/api/auth')
        
        dispatch({
            type: USER_LOADED,
            payload: res.data
        })
    } catch (err) {
        dispatch({
            type: AUTH_ERROR
        })
        
    }
}

//register user
export const register = ({ name, email,type_of, password}) => async dispatch => {

    const config = {
        headers: {
            'Content-Type': 'application/json'
        }

        
    }
    const body = JSON.stringify({ name, email,type_of, password})

    try {

        const res = await axios.post('/api/users', body, config)

        dispatch({
            type: REGISTER_SUCCESS,
            payload: res.data
        })
        dispatch(loadUser())
        
    } catch (err) {

        const errors = err.response.data.errors

        if(errors) {
            errors.forEach(error => dispatch( setAlert(error.msg, 'danger')))
        }
        
        dispatch({
            type: REGISTER_FAIL
        })
    }
}

//login user
export const login = ({ email, password}) => async dispatch => {

    const config = {
        headers: {
            'Content-Type': 'application/json'
        }

        
    }
    const body = JSON.stringify({ email, password})

    try {

        const res = await axios.post('/api/auth', body, config)

        dispatch({
            type: LOGIN_SUCCESS,
            payload: res.data
        })

        dispatch(loadUser())
        
    } catch (err) {

        const errors = err.response.data.errors

        if(errors) {
            errors.forEach(error => dispatch( setAlert(error.msg, 'danger')))
        }
        
        dispatch({
            type: LOGIN_FAIL
        })
    }
}


//logout /clear profile
export const logout = () => dispatch => {
    dispatch({
        type: CLEAR_PROFILE
    })
    dispatch({
        type: LOGOUT
    })

}

//update avatar
export const updateAvatar = (image) => async dispatch => {
    try {
        const form = new FormData();
        form.append('file',image);
        form.append('upload_preset','anlkbjq8')
        let instance = axios.create();
        delete instance.defaults.headers.common['x-auth-token'];
    
        
        const response = await instance.post('https://api.cloudinary.com/v1_1/webbid/image/upload', form)
        const avatar = response.data.url.replace('upload/','upload/w_200,h_200,c_fill,g_face,r_max/')
        
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const res = await axios.put('/api/users/avatar', {avatar}, config)

        dispatch({
            type: UPDATE_AVATAR,
            payload: res.data.avatar
        })
        dispatch(setAlert('Avatar Updated', 'success'))
    } catch (err) {
        console.log(err)
        dispatch( setAlert("Error in Avatar Uploading", 'danger'))
    }
}