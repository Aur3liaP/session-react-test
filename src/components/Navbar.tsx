import { NavLinks } from "../lib/Navlinks";
import Navlinks from "./Navlinks";

export default function Navbar() {
  return (
      <nav className="bg-[background-color] shadow-sm px-5">
        <div className="flex justify-between items-center">
          <a className="cursor-pointer">
            <span className="text-3xl text-red-700 font-bold inline-block hover:animate-spin cursor-pointer">N</span>
          </a>
          <div className="flex">
            {NavLinks.map((link => (
                <Navlinks text={link.name} path={link.path}/>
            )))}
          </div>
          <div>
            <Navlinks text="Watchlist"/>
          </div>
          
        </div>
      </nav>
)
}