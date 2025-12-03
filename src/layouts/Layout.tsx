import Navigationbar from "../components/Navigationbar";
import WatchlistPanel from "../components/WatchlistPanel";
import ScrollToTopButton from "../components/ScrollToTopButton";
import { Outlet } from "react-router";
import { useWatchlistStore } from "../services/stores/watchlistStore";

export default function Layout() {
  const {isWatchlistOpen} = useWatchlistStore()

  return (
    <>
      <Navigationbar />
      <Outlet />
      {isWatchlistOpen && <WatchlistPanel />}

      <ScrollToTopButton />
    </>
  );
}
