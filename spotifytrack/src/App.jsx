import {
  createPaginatedRowModel,
  rowPaginationFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { useEffect, useMemo, useState } from "react";
import spotifyLogo from "./assets/Spotify_Full_Logo_RGB_White.png";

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
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [activeTrack, setActiveTrack] = useState(null);
  const [genreFilter, setGenreFilter] = useState("All");

  const [trackTitleError, setTrackTitleError] = useState("");
  const [genreError, setGenreError] = useState("");
  const [artistNameError, setArtistNameError] = useState("");
  const [ratingError, setRatingError] = useState("");
  const [recordLabelError, setRecordLabelError] = useState("");
  const [userRoleError, setUserRoleError] = useState("");

  useEffect(() => {
    setActiveTrack(selectedTrack);
  }, [selectedTrack]);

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

  const filteredTracks = useMemo(() => {
    if (genreFilter === "All") {
      return tracks;
    }

    return tracks.filter((track) => track.genre === genreFilter);
  }, [genreFilter, tracks]);

  const table = useTable({
    features: trackTableFeatures,
    data: filteredTracks,
    columns: columns,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 3,
      },
    },
  });

  const handleGenreFilterChange = (event) => {
    setGenreFilter(event.target.value);
    table.setPageIndex(0);
  };

  const inputStyle =
    "w-full rounded-md border border-[#3E3E3E] bg-[#242424] px-3 py-3 text-white outline-none focus:border-[#1DB954]";
  const labelStyle = "mb-2 block text-sm font-bold text-white";
  const errorStyle = "mt-1 text-sm text-[#F15E6C]";

  return (
    <div className="min-h-screen bg-black font-sans text-white">
      <header className="flex min-h-20 flex-wrap items-center justify-between gap-4 bg-black px-5 py-4">
        <img
          src={spotifyLogo}
          alt="Spotify"
          className="h-9 w-32 object-contain object-left"
        />

        <div className="hidden flex-1 items-center justify-center md:flex">
          <div className="w-full max-w-xl rounded-full bg-[#242424] px-6 py-3 text-[#B3B3B3]">
            What do you want to track?
          </div>
        </div>

        <div className="rounded-full bg-white px-5 py-2 text-sm font-bold text-black">
          {tracks.length} track(s)
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-80px)] flex-col gap-2 px-2 pb-2 lg:flex-row">
        <aside className="rounded-xl bg-[#121212] p-5 text-white lg:sticky lg:top-2 lg:h-[calc(100vh-88px)] lg:w-80">
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold">Your Library</h1>
              <button
                type="button"
                onClick={() => setCurrentView("form")}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#242424] text-2xl text-[#B3B3B3] hover:bg-[#2F2F2F] hover:text-white"
              >
                +
              </button>
            </div>

            <div className="mt-6 flex gap-2 lg:flex-col">
              <button
                type="button"
                onClick={() => setCurrentView("form")}
                className={
                  currentView === "form"
                    ? "cursor-pointer rounded-full bg-white px-5 py-3 text-left text-sm font-bold text-black"
                    : "cursor-pointer rounded-full bg-[#242424] px-5 py-3 text-left text-sm font-semibold text-[#B3B3B3] hover:bg-[#2F2F2F] hover:text-white"
                }
              >
                Register
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("registry")}
                className={
                  currentView === "registry"
                    ? "cursor-pointer rounded-full bg-white px-5 py-3 text-left text-sm font-bold text-black"
                    : "cursor-pointer rounded-full bg-[#242424] px-5 py-3 text-left text-sm font-semibold text-[#B3B3B3] hover:bg-[#2F2F2F] hover:text-white"
                }
              >
                Registry ({tracks.length})
              </button>
            </div>

            <div className="mt-6 rounded-lg bg-[#242424] p-5">
              <p className="font-bold">
                {tracks.length === 0
                  ? "Create your first track"
                  : "Grow your track library"}
              </p>
              <p className="mt-2 text-sm text-[#D0D0D0]">
                Add music details and keep every record in one place.
              </p>
              <button
                type="button"
                onClick={() => setCurrentView("form")}
                className="mt-5 cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-bold text-black hover:scale-105"
              >
                Add track
              </button>
            </div>

            <div className="mt-auto hidden pt-8 text-xs text-[#B3B3B3] lg:block">
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                <span>Tracks</span>
                <span>Artists</span>
                <span>Genres</span>
                <span>Labels</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="w-full flex-1 overflow-hidden rounded-xl bg-[#121212] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          {currentView === "form" ? (
            <section>
              <div className="mb-8 rounded-xl bg-gradient-to-b from-[#242424] to-[#181818] px-6 py-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                  Track Registration
                </p>
                <h2 className="mt-2 text-3xl font-black">Add a New Track</h2>
                <p className="mt-2 text-sm text-[#B3B3B3]">
                  Complete every field before adding the track to your registry.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[#2A2A2A] bg-[#181818] p-5 sm:p-7"
              >
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="trackTitle" className={labelStyle}>
                      Track Title
                    </label>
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
                      className={inputStyle}
                    />
                    {trackTitleError && (
                      <p className={errorStyle}>{trackTitleError}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="genre" className={labelStyle}>
                      Genre
                    </label>
                    <select
                      id="genre"
                      value={genre}
                      onChange={(event) => {
                        setGenre(event.target.value);
                        validateGenre(event.target.value);
                      }}
                      required
                      className={inputStyle}
                    >
                      <option value="">Select a genre</option>
                      <option value="Pop">Pop</option>
                      <option value="Rock">Rock</option>
                      <option value="Indie">Indie</option>
                      <option value="Jazz">Jazz</option>
                    </select>
                    {genreError && <p className={errorStyle}>{genreError}</p>}
                  </div>

                  <div>
                    <label htmlFor="artistName" className={labelStyle}>
                      Artist Name
                    </label>
                    <input
                      id="artistName"
                      type="text"
                      value={artistName}
                      onChange={(event) => {
                        setArtistName(event.target.value);
                        validateArtistName(event.target.value);
                      }}
                      required
                      className={inputStyle}
                    />
                    {artistNameError && (
                      <p className={errorStyle}>{artistNameError}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rating" className={labelStyle}>
                      Rating/BPM
                    </label>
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
                      className={inputStyle}
                    />
                    {ratingError && <p className={errorStyle}>{ratingError}</p>}
                  </div>

                  <div>
                    <label htmlFor="recordLabel" className={labelStyle}>
                      Record Label Name
                    </label>
                    <input
                      id="recordLabel"
                      type="text"
                      value={recordLabel}
                      onChange={(event) => {
                        setRecordLabel(event.target.value);
                        validateRecordLabel(event.target.value);
                      }}
                      required
                      className={inputStyle}
                    />
                    {recordLabelError && (
                      <p className={errorStyle}>{recordLabelError}</p>
                    )}
                  </div>

                  <div>
                    <p className={labelStyle}>User Role</p>
                    <div className="flex min-h-10 flex-wrap items-center gap-5 rounded-md border border-[#3E3E3E] bg-[#242424] px-3 py-3">
                      <label className="flex cursor-pointer items-center gap-2 text-sm">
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
                          className="accent-[#1DB954]"
                        />
                        Creator
                      </label>

                      <label className="flex cursor-pointer items-center gap-2 text-sm">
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
                          className="accent-[#1DB954]"
                        />
                        Listener
                      </label>
                    </div>
                    {userRoleError && (
                      <p className={errorStyle}>{userRoleError}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 cursor-pointer rounded-full bg-[#1DB954] px-7 py-3 font-bold text-black hover:scale-105 hover:bg-[#1ED760]"
                >
                  Add Track
                </button>
              </form>
            </section>
          ) : (
            <section>
              <div className="mb-8 rounded-xl bg-gradient-to-b from-[#242424] to-[#181818] px-6 py-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                  Playlist Records
                </p>
                <h2 className="mt-2 text-3xl font-black">Your Track Library</h2>
                <p className="mt-2 text-sm text-[#B3B3B3]">
                  Select a row to open its complete track profile.
                </p>
              </div>

              <div className="mb-6 flex flex-col gap-4 rounded-xl bg-[#181818] p-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="w-full sm:max-w-xs">
                  <label htmlFor="genreFilter" className={labelStyle}>
                    Filter by Genre
                  </label>
                  <select
                    id="genreFilter"
                    value={genreFilter}
                    onChange={handleGenreFilterChange}
                    className={inputStyle}
                  >
                    <option value="All">All Genres</option>
                    <option value="Pop">Pop</option>
                    <option value="Rock">Rock</option>
                    <option value="Indie">Indie</option>
                    <option value="Jazz">Jazz</option>
                  </select>
                </div>
                <p className="text-sm font-semibold text-[#B3B3B3]">
                  Showing {filteredTracks.length} of {tracks.length} track(s)
                </p>
              </div>

              <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                <div className="w-full min-w-0">
                  <div className="overflow-hidden rounded-xl border border-[#2A2A2A]">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[760px] border-collapse bg-[#181818] text-left text-white">
                        <thead className="bg-[#242424] text-white">
                          {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                              {headerGroup.headers.map((header) => (
                                <th
                                  key={header.id}
                                  className="border-r border-[#3E3E3E] px-4 py-4 text-xs font-bold uppercase tracking-wide last:border-r-0"
                                >
                                  <table.FlexRender header={header} />
                                </th>
                              ))}
                            </tr>
                          ))}
                        </thead>

                        <tbody>
                          {table.getRowModel().rows.length === 0 ? (
                            <tr>
                              <td
                                colSpan={columns.length}
                                className="px-4 py-10 text-center text-[#B3B3B3]"
                              >
                                No tracks match this genre.
                              </td>
                            </tr>
                          ) : (
                            table.getRowModel().rows.map((row) => (
                              <tr
                                key={row.id}
                                onClick={() => setSelectedTrack(row.original)}
                                className={
                                  selectedTrack &&
                                  selectedTrack.id === row.original.id
                                    ? "cursor-pointer border-b border-[#2A2A2A] bg-[#1DB954] text-black"
                                    : "cursor-pointer border-b border-[#2A2A2A] bg-[#181818] hover:bg-[#242424]"
                                }
                              >
                                {row.getAllCells().map((cell) => (
                                  <td
                                    key={cell.id}
                                    className="px-4 py-3 text-sm"
                                  >
                                    <table.FlexRender cell={cell} />
                                  </td>
                                ))}
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#181818] p-4">
                    <button
                      type="button"
                      onClick={() => table.previousPage()}
                      disabled={!table.getCanPreviousPage()}
                      className="cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-bold text-black hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    <span className="text-sm font-semibold">
                      Page {table.state.pagination.pageIndex + 1} of{" "}
                      {table.getPageCount() || 1}
                    </span>

                    <button
                      type="button"
                      onClick={() => table.nextPage()}
                      disabled={!table.getCanNextPage()}
                      className="cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-bold text-black hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCurrentView("form")}
                    className="mt-4 cursor-pointer rounded-full bg-[#1DB954] px-6 py-3 font-bold text-black hover:scale-105 hover:bg-[#1ED760]"
                  >
                    Add Another Track
                  </button>
                </div>

                <div className="w-full lg:max-w-sm">
                  {activeTrack ? (
                    <div className="rounded-xl bg-[#181818] p-4">
                      <div className="flex aspect-square items-end rounded-lg bg-[#1DB954] p-6">
                        <span className="text-7xl font-black text-white">
                          ♪
                        </span>
                      </div>

                      <div className="px-2 pt-5">
                        <p className="text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                          Now Tracking
                        </p>
                        <h3 className="mt-2 text-3xl font-black text-white">
                          {activeTrack.trackTitle}
                        </h3>
                        <p className="mt-1 text-[#B3B3B3]">
                          {activeTrack.artistName}
                        </p>
                        <span className="mt-4 inline-block rounded-full bg-white px-4 py-1 text-xs font-bold uppercase text-black">
                          {activeTrack.userRole}
                        </span>
                      </div>

                      <div className="mt-5 space-y-3 rounded-lg bg-[#242424] p-5 text-sm text-[#D0D0D0]">
                        <p>
                          <span className="font-semibold">Genre:</span>{" "}
                          {activeTrack.genre}
                        </p>
                        <p>
                          <span className="font-semibold">Rating/BPM:</span>{" "}
                          {activeTrack.rating}
                        </p>
                        <p>
                          <span className="font-semibold">Record Label:</span>{" "}
                          {activeTrack.recordLabel}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-[#3E3E3E] bg-[#181818] p-6">
                      <div className="flex aspect-square items-center justify-center rounded-lg bg-[#242424] text-7xl text-[#535353]">
                        ♪
                      </div>
                      <p className="mt-5 text-xl font-bold">Pick a Track</p>
                      <p className="mt-2 text-sm text-[#B3B3B3]">
                        Click any table row to view its full details here.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
