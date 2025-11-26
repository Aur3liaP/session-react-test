import { useContext } from "react";
import Navigationbar from "../components/Navigationbar";
import WatchlistPanel from "../components/WatchlistPanel";
import ScrollToTopButton from "../components/ScrollToTopButton";
import { Outlet } from "react-router";
import WatchlistContext from "../context/WatchlistProvider";

export default function Layout() {
  const {isWatchlistOpen } = useContext(WatchlistContext);

  return (
    <>
      <Navigationbar/>
      <Outlet/>
      {isWatchlistOpen && (
        <WatchlistPanel/>
      )}

      <ScrollToTopButton />
    </>
  );
}
