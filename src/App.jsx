import { Route, Routes } from "react-router";
import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { UserContext } from "./context/UserContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Account from "./pages/Account";
import Signup from "./pages/Signup";
import { ToastContainer } from "react-toastify";

function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("userData")),
  );

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <div className="flex min-h-screen flex-col bg-[#f0f0f0]">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/account" element={<Account />} />
          </Routes>
          <ToastContainer />
        </main>
        <Footer />
      </div>
    </UserContext.Provider>
  );
}

export default App;
