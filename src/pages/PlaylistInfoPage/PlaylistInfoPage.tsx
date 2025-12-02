import { useParams } from "react-router-dom";
import { PLAYLISTS } from "../../data";
import "./PlaylistInfoPage.css";

export function PlaylistInfoPage() {
  const { playlistId } = useParams();
  const playlist = PLAYLISTS[Number(playlistId)];

  if (!playlist) {
    return (
      <div className="userInfoPage">
        <h2>PlaylistInfoPage</h2>

        <div className="users">
          <p>плейлиста таким userId нет</p>
        </div>
      </div>
    );
  }

  return (
    <div className="PlaylistInfoPage">
      <h2>PlaylistInfoPage</h2>

      <div className="users">
        <p>Жанр: {playlist.genre}</p>
        <p>Название: {playlist.name}</p>
      </div>

      <ul>
        {playlist.songs.map((song, index) => (
          <li key={index}>-{song}</li>
        ))}
      </ul>
    </div>
  );
}
