import { API } from "../_api";
import { useJwt } from "react-jwt";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post('/login', { email, password });
    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

// register user
export const register = async ({ email, name, password }) => {
  try {
    const { data } = await API.post('/register', { email, name, password });
    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

// logout user
export const logout = async ({token}) => {
  try {
    const {data} = await API.post('/logout', {token}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
    localStorage.removeItem('token');
    return data;
  } catch (error) { 
    console.error(error);
    throw error
  }
}



// mengecek toke masih valid atau tidak
export const useDecodeToken = (token) => {
  const { decodedToken, isExpired } = useJwt(token);

  try {
    
    if (isExpired) {
      return {
        success: false,
        message: "Token expired",
        data: null,
      }
    }
      

    return {
      success: true,
      message: "Token valid",
      data: decodedToken,
    }

  } catch (error) {
    return {
      success: false,
      message: error.message,
      data: null,
    }
  }
}

