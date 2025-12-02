import { Link, useParams } from "react-router-dom";
import { USERS } from "../../data";
import "./UserInfoPage.css";

export function UserInfoPage() {
  const { userId } = useParams();
  const user = USERS[Number(userId)];

  if (!user) {
    return (
      <div className="userInfoPage">
        <h2>UserInfoPage</h2>

        <div className="users">
          <p>пользователя таким userId нет</p>
        </div>
      </div>
    );
  }

  return (
    <div className="userInfoPage">
      <h2>UserInfoPage</h2>

      <div className="user-info">
        <p>{user.jobTitle}</p>
        <p>{user.email}</p>
        <img src={user.avatar} alt="" width={200} height={200} />
        <p>{user.fullName}</p>
        <p>{user.bio}</p>
      </div>

      {user.playlist && (
        <div className="playlistName" style={{color: 'darkcyan'}}>
          playlist:{" "}
          <Link to={`/playlists/${user.playlist.id}`}>
            {user.playlist.name}
          </Link>
        </div>
      )}
    </div>
  );
}
