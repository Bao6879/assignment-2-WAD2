import { useState, createContext } from "react";
import { login, signup } from "../../api/tasky-api";

export const AuthContext = createContext(null); //eslint-disable-line

const AuthContextProvider = (props) => {
  const existingToken = localStorage.getItem("token");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState(existingToken); //eslint-disable-line
  const [userName, setUserName] = useState("");
  const [message, setMessage] = useState("What up");

  //Function to put JWT token in local storage.
  const setToken = (data) => {
    localStorage.setItem("token", data);
    setAuthToken(data);
  };

  const authenticate = async (username, password) => {
    const result = await login(username, password);
    if (result.token) {
      setToken(result.token);
      setIsAuthenticated(true);
      setUserName(username);
      setMessage(result.msg);
    } else {
      setMessage(result.msg);
    }
  };

  const register = async (username, password) => {
    const result = await signup(username, password);
    setMessage(result.msg);
    return result.success;
  };

  const signout = () => {
    setMessage("What up");
    setTimeout(() => setIsAuthenticated(false), 100);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        message,
        authenticate,
        register,
        signout,
        userName,
      }}
    >
      {props.children} {/* eslint-disable-line */}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
