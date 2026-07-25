import { Navbar } from "../../components/Navbar";
import { Login } from "../../components/Login";


export const AuthLogin = () => {
  return (
    <>
    <Navbar />
    <main className="flex h-screen items-center justify-center bg-green-100">
      <Login />
    </main>
    </>
  )
}