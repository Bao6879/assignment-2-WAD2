import { BrowserRouter, Route, Routes } from "react-router";
import AuthPage from "./pages/AuthPage";
import MultiversePage from "./pages/MultiversePage";
import UniversePage from "./pages/UniversePage";
import SystemPage from "./pages/SystemPage";
import GalaxyPage from "./pages/GalaxyPage";
import CivilizationPage from "./pages/CivilizationPage";
import EventPage from "./pages/EventPage";
import PantheonPage from "./pages/PantheonPage";
import GodPage from "./pages/GodPage";
import AuthContextProvider from "./contexts/authContext";
import ProtectedRoutes from "./protectedRoutes";
import Header from "./components/SiteHeader";
import Background from "./components/Background";
import NotFound from "./pages/NotFound";
import "./App.css";
import MyUniversesPage from "./pages/MyUniversesPage";
import WatchlistPage from "./pages/WatchlistPage";
import WatchlistContextProvider from "./contexts/watchlistContext";
import AccountPage from "./pages/AccountPage";
const App = () => {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <WatchlistContextProvider>
          <Background />
          <Header />
          <Routes>
            <Route path="/pantheon" element={<PantheonPage />} />
            <Route path="/pantheon/minor" element={<PantheonPage />} />
            <Route path="/gods/:id" element={<GodPage />} />
            <Route path="/" element={<MultiversePage />} />
            <Route path="/universes/:id" element={<UniversePage />} />
            <Route path="/galaxies/:id" element={<GalaxyPage />} />
            <Route path="/systems/:id" element={<SystemPage />} />
            <Route path="/civilizations" element={<CivilizationPage />} />
            <Route path="/events" element={<EventPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/signup" element={<AuthPage />} />
            <Route element={<ProtectedRoutes />}>
              <Route path="/account" element={<AccountPage />} />
              <Route path="/account/universes" element={<MyUniversesPage />} />
              <Route path="/watchlist" element={<WatchlistPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </WatchlistContextProvider>
      </AuthContextProvider>
    </BrowserRouter>
  );
};

export default App;
