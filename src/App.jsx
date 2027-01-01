import { Route, Routes } from "react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import Footer from "./components/Footer";
import GuestRoute from "./components/GuestRoute";
import Header from "./components/Header";
import Loader from "./components/Loader";
import ProtectedRoute from "./components/ProtectedRoute";
import { UserContext } from "./context/UserContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Account from "./pages/Account";
import Post from "./pages/Post";
import Signup from "./pages/Signup";
import { ToastContainer } from "react-toastify";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";

// Loaded only when opened, as it includes the heavy chart library
const Analytics = lazy(() => import("./pages/Analytics"));

const getStoredUser = () => JSON.parse(localStorage.getItem("userData"));

function App() {
  const [user, setUser] = useState(getStoredUser);

  // Re-check the login when the back button restores a cached page,
  // or when the user logs in or out in another tab
  useEffect(() => {
    const syncUser = () => setUser(getStoredUser());

    window.addEventListener("pageshow", syncUser);
    window.addEventListener("storage", syncUser);
    return () => {
      window.removeEventListener("pageshow", syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <div className="flex min-h-screen flex-col bg-[#f0f0f0]">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<Post />} />
            <Route element={<GuestRoute />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Route>
            <Route element={<ProtectedRoute />}>
              <Route path="/account" element={<Account />} />
              <Route
                path="/account/analytics"
                element={
                  <Suspense fallback={<Loader />}>
                    <Analytics />
                  </Suspense>
                }
              />
              <Route path="/createPost" element={<CreatePost />} />
              <Route path="/editPost/:id" element={<EditPost />} />
            </Route>
          </Routes>
          <ToastContainer />
        </main>
        <Footer />
      </div>
    </UserContext.Provider>
  );
}

export default App;
