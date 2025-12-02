import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router-dom";
import "./app.css";
import { MainPage, UserInfoPage, UsersPage } from "./pages";
import { PlaylistsPage } from "./pages/PlaylistsPage/PlaylistsPage";
import { PlaylistInfoPage } from "./pages/PlaylistInfoPage/PlaylistInfoPage";

export function App() {
  return (
    <BrowserRouter>
      <header className="header">
        <nav className="navMenu">
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "")}
            to={"/"}
          >
            Главная
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "")}
            to={"/users"}
          >
            Пользователи
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "")}
            to={"/playlists"}
          >
            Плейлисты
          </NavLink>
        </nav>
      </header>

      <div className="section">
{/*         <nav className="navMenu">
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "")}
            to={"/"}
          >
            Главная
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "")}
            to={"/users"}
          >
            Пользователи
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "")}
            to={"/playlists"}
          >
            Плейлисты
          </NavLink>
        </nav> */}

        <main className="content">
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/:userId" element={<UserInfoPage />} />
            <Route path="/playlists" element={<PlaylistsPage />} />
            <Route
              path="/playlists/:playlistId"
              element={<PlaylistInfoPage />}
            />
          </Routes>
        </main>
      </div>

      <div className="footer">
        <a href="https://skillbox.ru/code/">https://skillbox.ru/</a>
      </div>
    </BrowserRouter>
  );
}
