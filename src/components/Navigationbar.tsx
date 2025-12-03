import { useEffect, useState } from "react";
import { NavLinks } from "../lib/Navlinks";
import Navlinks from "./Navlinks";
import { Link } from "react-router";
import { useWatchlistCount, useWatchlistStore } from "../services/stores/watchlistStore";

export default function Navigationbar() {
  const {setIsWatchlistOpen } = useWatchlistStore()
  const watchlistCount = useWatchlistCount();

  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`shadow-sm px-5 fixed top-0 z-50 w-full
        ${isScrolled ? "bg-[#252525]/70 backdrop-blur-sm" : "bg-[#252525]"}`}
    >
      <div className="flex justify-between items-center">
        <a className="cursor-pointer w-1/5">
          <span className="text-3xl text-red-700 font-bold inline-block hover:animate-spin cursor-pointer">
            N
          </span>
        </a>
        <div className="flex justify-center items-center w-3/5">
          {NavLinks &&
            NavLinks.map((link) => (
              <div key={link.name}>
                <Navlinks text={link.name} path={link.path} />
              </div>
            ))}
        </div>
        <div
          onClick={() => setIsWatchlistOpen(true)}
          className=" w-1/5 flex justify-end"
        >
          <Navlinks
            text={`Watchlist ${
              watchlistCount > 0 ? `(${watchlistCount})` : ""
            }`}
          />
        </div>

        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
              />
            </div>
          </div>
          <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-black">
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
