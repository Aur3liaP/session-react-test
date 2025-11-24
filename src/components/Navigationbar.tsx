import { useEffect, useState } from "react";
import { NavLinks } from "../lib/Navlinks";
import Navlinks from "./Navlinks";

type NavbarProps = {
  openWatchlist: () => void;
  watchlistCount : number
}

export default function Navigationbar({openWatchlist, watchlistCount} : NavbarProps) {
  
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
      <nav className={`shadow-sm px-5 fixed top-0 z-50 w-full
        ${isScrolled ? "bg-[#252525]/70 backdrop-blur-sm" : "bg-[#252525]"
      }`}
        >
        <div className="flex justify-between items-center">
          <a className="cursor-pointer w-1/5">
            <span className="text-3xl text-red-700 font-bold inline-block hover:animate-spin cursor-pointer">N</span>
          </a>
          <div className="flex justify-center w-3/5" >
            {NavLinks && NavLinks.map((link => (
              <div key={link.name}>
                <Navlinks text={link.name} path={link.path}/>
              </div>
            )))}
          </div>
          <div onClick={openWatchlist} className=" w-1/5 flex justify-end">
            <Navlinks text={`Watchlist ${watchlistCount>0 ? `(${watchlistCount})` : '' }`}/>
          </div>
          
        </div>
      </nav>
)
}