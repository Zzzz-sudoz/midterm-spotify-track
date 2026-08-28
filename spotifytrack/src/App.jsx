import { useState } from "react";
import "./App.css";

function App() {
  const [trackTitle, setTrackTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [artistName, setArtistName] = useState("");
  const [rating, setRating] = useState("");
  const [recordLabel, setRecordLabel] = useState("");
  const [userRole, setUserRole] = useState("");

  return (
    <>
      <h1>Spotify Track & Playlist Manager</h1>

      <form>
        <div>
          <label htmlFor="trackTitle">Track Title</label>
          <input
            id="trackTitle"
            type="text"
            value={trackTitle}
            onChange={(event) => setTrackTitle(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="genre">Genre</label>
          <select
            id="genre"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          >
            <option value="">Select a genre</option>
            <option value="Pop">Pop</option>
            <option value="Rock">Rock</option>
            <option value="Indie">Indie</option>
            <option value="Jazz">Jazz</option>
          </select>
        </div>

        <div>
          <label htmlFor="artistName">Artist Name</label>
          <input
            id="artistName"
            type="text"
            value={artistName}
            onChange={(event) => setArtistName(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="rating">Rating/BPM</label>
          <input
            id="rating"
            type="number"
            value={rating}
            onChange={(event) => setRating(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="recordLabel">Record Label Name</label>
          <input
            id="recordLabel"
            type="text"
            value={recordLabel}
            onChange={(event) => setRecordLabel(event.target.value)}
          />
        </div>

        <div>
          <p>User Role</p>

          <label>
            <input
              type="radio"
              name="userRole"
              value="Creator"
              checked={userRole === "Creator"}
              onChange={(event) => setUserRole(event.target.value)}
            />
            Creator
          </label>

          <label>
            <input
              type="radio"
              name="userRole"
              value="Listener"
              checked={userRole === "Listener"}
              onChange={(event) => setUserRole(event.target.value)}
            />
            Listener
          </label>
        </div>

        <button type="button">Submit</button>
      </form>
    </>
  );
}

export default App;
