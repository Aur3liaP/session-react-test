import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Layout from "./layouts/Layout";
import Medias from "./pages/Medias";
import MediaDetails from "./pages/MediaDetails";
import WorkInProgress from "./components/WorkInProgress";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { WatchlistProvider } from "./services/context/WatchlistProvider";
import { MediaProvider } from "./services/context/MediaProvider";
import AuthLayout from "./layouts/AuthLayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <MediaProvider>
          <WatchlistProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<AuthLayout />}>
                    <Route index element={<Home />} />
                    <Route path="medias" element={<Medias />} />
                    <Route path="movies/:id" element={<MediaDetails />} />
                  </Route>

                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  <Route path="*" element={<WorkInProgress />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </WatchlistProvider>
        </MediaProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;
