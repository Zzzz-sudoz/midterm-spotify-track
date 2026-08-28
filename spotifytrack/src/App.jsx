import {
  createPaginatedRowModel,
  rowPaginationFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import "./App.css";

const trackTableFeatures = tableFeatures({
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});

function App() {
  const [trackTitle, setTrackTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [artistName, setArtistName] = useState("");
  const [rating, setRating] = useState("");
  const [recordLabel, setRecordLabel] = useState("");
  const [userRole, setUserRole] = useState("");
  const [tracks, setTracks] = useState([]);
  const [currentView, setCurrentView] = useState("form");

  const [trackTitleError, setTrackTitleError] = useState("");
  const [genreError, setGenreError] = useState("");
  const [artistNameError, setArtistNameError] = useState("");
  const [ratingError, setRatingError] = useState("");
  const [recordLabelError, setRecordLabelError] = useState("");
  const [userRoleError, setUserRoleError] = useState("");

  const validateTrackTitle = (value) => {
    if (value.trim() === "") {
      setTrackTitleError("Track title is required.");
      return false;
    }

    if (value.trim().length < 3) {
      setTrackTitleError("Track title must be at least 3 characters.");
      return false;
    }

    setTrackTitleError("");
    return true;
  };

  const validateGenre = (value) => {
    if (value === "") {
      setGenreError("Genre is required.");
      return false;
    }

    setGenreError("");
    return true;
  };

  const validateArtistName = (value) => {
    if (value.trim() === "") {
      setArtistNameError("Artist name is required.");
      return false;
    }

    setArtistNameError("");
    return true;
  };

  const validateRating = (value) => {
    if (value === "") {
      setRatingError("Rating/BPM is required.");
      return false;
    }

    if (Number(value) < 1 || Number(value) > 100) {
      setRatingError("Rating/BPM must be between 1 and 100.");
      return false;
    }

    setRatingError("");
    return true;
  };

  const validateRecordLabel = (value) => {
    if (value.trim() === "") {
      setRecordLabelError("Record label name is required.");
      return false;
    }

    setRecordLabelError("");
    return true;
  };

  const validateUserRole = (value) => {
    if (value === "") {
      setUserRoleError("User role is required.");
      return false;
    }

    setUserRoleError("");
    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trackTitleIsValid = validateTrackTitle(trackTitle);
    const genreIsValid = validateGenre(genre);
    const artistNameIsValid = validateArtistName(artistName);
    const ratingIsValid = validateRating(rating);
    const recordLabelIsValid = validateRecordLabel(recordLabel);
    const userRoleIsValid = validateUserRole(userRole);

    const formIsValid =
      trackTitleIsValid &&
      genreIsValid &&
      artistNameIsValid &&
      ratingIsValid &&
      recordLabelIsValid &&
      userRoleIsValid;

    if (!formIsValid) {
      return;
    }

    const newTrack = {
      id: tracks.length + 1,
      trackTitle: trackTitle,
      genre: genre,
      artistName: artistName,
      rating: Number(rating),
      recordLabel: recordLabel,
      userRole: userRole,
    };

    setTracks([...tracks, newTrack]);
    setTrackTitle("");
    setGenre("");
    setArtistName("");
    setRating("");
    setRecordLabel("");
    setUserRole("");
    setCurrentView("registry");
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: "trackTitle",
        header: "Track Title",
      },
      {
        accessorKey: "genre",
        header: "Genre",
      },
      {
        accessorKey: "artistName",
        header: "Artist Name",
      },
      {
        accessorKey: "rating",
        header: "Rating/BPM",
      },
      {
        accessorKey: "recordLabel",
        header: "Record Label",
      },
      {
        accessorKey: "userRole",
        header: "User Role",
      },
    ],
    [],
  );

  const table = useTable({
    features: trackTableFeatures,
    data: tracks,
    columns: columns,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 3,
      },
    },
  });

  return (
    <>
      <h1>Spotify Track & Playlist Manager</h1>

      {currentView === "form" ? (
        <>
          <h2>Register Track</h2>

          <form onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="trackTitle">Track Title</label>
              <input
                id="trackTitle"
                type="text"
                value={trackTitle}
                onChange={(event) => {
                  setTrackTitle(event.target.value);
                  validateTrackTitle(event.target.value);
                }}
                required
                minLength={3}
              />
              {trackTitleError && <p>{trackTitleError}</p>}
            </div>

            <div>
              <label htmlFor="genre">Genre</label>
              <select
                id="genre"
                value={genre}
                onChange={(event) => {
                  setGenre(event.target.value);
                  validateGenre(event.target.value);
                }}
                required
              >
                <option value="">Select a genre</option>
                <option value="Pop">Pop</option>
                <option value="Rock">Rock</option>
                <option value="Indie">Indie</option>
                <option value="Jazz">Jazz</option>
              </select>
              {genreError && <p>{genreError}</p>}
            </div>

            <div>
              <label htmlFor="artistName">Artist Name</label>
              <input
                id="artistName"
                type="text"
                value={artistName}
                onChange={(event) => {
                  setArtistName(event.target.value);
                  validateArtistName(event.target.value);
                }}
                required
              />
              {artistNameError && <p>{artistNameError}</p>}
            </div>

            <div>
              <label htmlFor="rating">Rating/BPM</label>
              <input
                id="rating"
                type="number"
                value={rating}
                onChange={(event) => {
                  setRating(event.target.value);
                  validateRating(event.target.value);
                }}
                required
                min={1}
                max={100}
              />
              {ratingError && <p>{ratingError}</p>}
            </div>

            <div>
              <label htmlFor="recordLabel">Record Label Name</label>
              <input
                id="recordLabel"
                type="text"
                value={recordLabel}
                onChange={(event) => {
                  setRecordLabel(event.target.value);
                  validateRecordLabel(event.target.value);
                }}
                required
              />
              {recordLabelError && <p>{recordLabelError}</p>}
            </div>

            <div>
              <p>User Role</p>

              <label>
                <input
                  type="radio"
                  name="userRole"
                  value="Creator"
                  checked={userRole === "Creator"}
                  onChange={(event) => {
                    setUserRole(event.target.value);
                    validateUserRole(event.target.value);
                  }}
                  required
                />
                Creator
              </label>

              <label>
                <input
                  type="radio"
                  name="userRole"
                  value="Listener"
                  checked={userRole === "Listener"}
                  onChange={(event) => {
                    setUserRole(event.target.value);
                    validateUserRole(event.target.value);
                  }}
                  required
                />
                Listener
              </label>

              {userRoleError && <p>{userRoleError}</p>}
            </div>

            <button type="submit">Submit</button>
          </form>
        </>
      ) : (
        <div>
          <h2>Track Registry</h2>
          <p>{tracks.length} track(s) registered.</p>

          <table>
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id}>
                      <table.FlexRender header={header} />
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getAllCells().map((cell) => (
                    <td key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div>
            <button
              type="button"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </button>

            <span>
              Page {table.state.pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </span>

            <button
              type="button"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </button>
          </div>

          <button type="button" onClick={() => setCurrentView("form")}>
            Add Another Track
          </button>
        </div>
      )}
    </>
  );
}

export default App;
