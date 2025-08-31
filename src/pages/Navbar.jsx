import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { WatchListContext } from "../context/WatchListContext";

const Navbar = () => {
  const { watchlist } = useContext(WatchListContext);

  return (
    <nav className="bg-gray-900/80 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center fixed w-full top-0 z-20 shadow-lg">
      <Link to="/"
        className="text-2xl font-extrabold tracking-wide hover:text-red-400 transition duration-300">🎬 MovieApp</Link>

      <div className="flex items-center gap-6">
        <Link to="/watchlist"
          className="relative text-lg font-medium hover:text-red-400 transition duration-300">
          Watchlist
          <span className="absolute -top-3 -right-5 bg-red-500 text-xs font-bold px-2 py-0.5 rounded-full shadow-md">
            {watchlist.length}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
