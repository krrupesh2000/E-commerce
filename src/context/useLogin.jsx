import { useContext } from "react";
import { LoginContext } from "./login-store";

export const useLogin = () => useContext(LoginContext);
