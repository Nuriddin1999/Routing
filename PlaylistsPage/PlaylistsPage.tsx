import { ChangeEvent } from "react";
import { PLAYLISTS, USERS } from "../../data";
import "./PlaylistsPage.css"
import { Link, useSearchParams } from "react-router-dom";

export function PlaylistsPage() {
  const [searchParam, setSearchParam] = useSearchParams();

  const handleSearchName = (event: ChangeEvent<HTMLInputElement>): void => {
    const { value } = event.target;
    const params = new URLSearchParams(searchParam);
    params.set("searchPlaylistName", value.toLowerCase());
    setSearchParam(params);
  };

  const handleSearchGenre = (event: ChangeEvent<HTMLInputElement>): void => {
    const { value } = event.target;
    const params = new URLSearchParams(searchParam);
    params.set("searchPlaylistGenre", value.toLowerCase());
    setSearchParam(params);
  };

  const searchName = searchParam.get("searchPlaylistName") || "";
  const searchGenre = searchParam.get("searchPlaylistGenre") || "";

  const filteredPlaylists = PLAYLISTS.filter(
    ({ genre }) => genre !== "Non Music"
  ).filter(
    ({ name, genre }) =>
      name.toLowerCase().includes(searchName.toLowerCase()) &&
      genre.toLowerCase().includes(searchGenre.toLowerCase())
  );

  if (filteredPlaylists.length === 0) {
    return (
      <div className="PlaylistsPage">
        <h2>PlaylistsPage</h2>
        <div className="playlists">
          <label>
            введите жанр{" "}
            <input
              type="text"
              value={searchGenre}
              onChange={handleSearchGenre}
            />
          </label>

          <label>
            введите плейлист{" "}
            <input type="text" value={searchName} onChange={handleSearchName} />
          </label>

          <div>Такаго плейлиста нет</div>
        </div>
      </div>
    );
  }

  return (
    <div className="PlaylistsPage">
      <h2>PlaylistsPage</h2>

      <div className="playlists">
        <label>
          введите жанр{" "}
          <input type="text" value={searchGenre} onChange={handleSearchGenre} />
        </label>

        <label>
          введите название{" "}
          <input type="text" value={searchName} onChange={handleSearchName} />
        </label>
        <ul>
          {filteredPlaylists.map(({ id, name }) => (
            <li key={id}>
              <Link to={`/playlists/${id}`}>
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
