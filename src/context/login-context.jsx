import { useReducer } from "react";
import { LoginContext } from "./login-store";
import { loginReducer } from "../reducers/loginReducer";

const getInitialToken = () => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return JSON.parse(localStorage.getItem("token"));
  } catch {
    return null;
  }
};

const LoginProvider = ({ children }) => {
  const initialState = {
    email: "",
    password: "",
    token: getInitialToken(),
  };

  const [{ email, password, token }, loginDispatch] = useReducer(
    loginReducer,
    initialState,
  );

  return (
    <LoginContext.Provider value={{ email, password, token, loginDispatch }}>
      {children}
    </LoginContext.Provider>
  );
};

export { LoginProvider };
