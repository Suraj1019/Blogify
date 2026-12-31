import { Route, Routes } from "react-router";
import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { UserContext } from "./context/UserContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Account from "./pages/Account";
import Post from "./pages/Post";
import Signup from "./pages/Signup";
import { ToastContainer } from "react-toastify";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import Analytics from "./pages/Analytics";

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
            <Route path="/post/:id" element={<Post />} />
            <Route path="/createPost" element={<CreatePost />} />
            <Route path="/editPost/:id" element={<EditPost />} />
            <Route path="/account/analytics" element={<Analytics />} />
          </Routes>
          <ToastContainer />
        </main>
        <Footer />
      </div>
    </UserContext.Provider>
  );
}

export default App;
