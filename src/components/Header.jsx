import { useContext } from "react";
import { Link } from "react-router";
import { UserContext } from "../context/UserContext";
import UserIcon from "../assets/UserIcon";

function Header() {
  const { user } = useContext(UserContext);

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-[#d8deec]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-8">
        <Link to="/" className="text-xl font-bold text-black">
          Blogify
        </Link>
        {user ? (
          <Link
            to="/account"
            className="flex items-center gap-2 rounded-full border border-gray-500 px-2 py-1 text-sm text-gray-900"
          >
            <UserIcon className="size-6 capitalize" />
            {user.name?.split(" ")[0]}
          </Link>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-full border border-gray-500 px-2 py-1 text-sm text-gray-900"
          >
            <UserIcon className="size-6" />
            Log in
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
