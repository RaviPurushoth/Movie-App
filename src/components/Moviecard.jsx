import React, { useContext } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { WatchListContext } from "../context/WatchListContext";

const Moviecard = ({ movie }) => {
  const { watchlist, toggleWatchList } = useContext(WatchListContext);
  const inWatchList = watchlist.some((m) => m.id === movie.id);

  return (
    <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl group">
      <img
        className="w-full h-80 object-cover opacity-90 group-hover:opacity-100 transition duration-300"
        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        alt={movie.title}/>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>

      <div className="absolute bottom-0 p-4 text-white">
        <h3 className="text-lg font-bold truncate group-hover:whitespace-normal">
          {movie.title}
        </h3>
        <p className="text-sm text-gray-300">{movie.release_date}</p>
      </div>

      <button
        onClick={() => toggleWatchList(movie)}
        className="absolute top-3 right-3 bg-black/60 rounded-full p-2 text-red-500 hover:bg-red-500 hover:text-white transition duration-300 shadow-md"
      >
        {inWatchList ? <FaHeart className="text-xl" /> : <FaRegHeart className="text-xl" />}
      </button>
    </div>
  );
};

export default Moviecard;
