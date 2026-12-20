import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import ProfilePage from "./pages/profilePage";
import AuthContextProvider from "./contexts/authContext";
import ProtectedRoutes from "./protectedRoutes";
import Header from "./components/SiteHeader";
import Background from "./components/Background";
import NotFound from "./pages/NotFound";
import "./App.css";
const App = () => {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <Background />
        <Header />
        <Routes>
          <Route path="/pantheon" element={<NotFound />} />
          <Route path="/pantheon/minor" element={<NotFound />} />
          <Route path="/gods/:id" element={<NotFound />} />
          <Route path="/" element={<NotFound />} />
          <Route path="/universes/:id" element={<NotFound />} />
          <Route path="/galaxies/:id" element={<NotFound />} />
          <Route path="/systems/:id" element={<NotFound />} />
          <Route path="/civilizations" element={<NotFound />} />
          <Route path="/events" element={<NotFound />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/account" element={<NotFound />} />
            <Route path="/account/universes" element={<NotFound />} />
            <Route path="/watchlist" element={<NotFound />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthContextProvider>
    </BrowserRouter>
  );
};

export default App;
