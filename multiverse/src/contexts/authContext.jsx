import { useState, createContext, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { login, signup, getMe } from "../../api/helper";

export const AuthContext = createContext(null); //eslint-disable-line

const AuthContextProvider = (props) => {
  const [token, setToken] = useState(localStorage.getItem("token")); //eslint-disable-line
  const queryClent = useQueryClient();

  const { data, error, isPending } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    enabled: token !== null,
    retry: false,
  });

  useEffect(() => {
    if (error && error.status === 401) {
      localStorage.removeItem("token");
      setToken(null);
    }
  }, [error]);

  const god = data ? data.god : null;
  const canWrite = data ? data.canWrite : false;
  const isAuthenticated = god !== null;
  const isAdmin = god !== null && god.rank === 9;
  const isLoading = token !== null && isPending;

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      setToken(data.token);
    },
  });

  const signupMutation = useMutation({
    mutationFn: signup,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      setToken(data.token);
    },
  });

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    queryClent.clear();
  }

  return (
    <AuthContext.Provider
      value={{
        god,
        canWrite,
        isAdmin,
        isAuthenticated,
        isLoading,
        loginMutation,
        signupMutation,
        logout,
      }}
    >
      {props.children} {/* eslint-disable-line */}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
