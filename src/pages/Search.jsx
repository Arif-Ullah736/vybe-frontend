import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { IoClose, IoSearch } from "react-icons/io5";
import dp from "../assets/dp.jpg";
import { serverUrl } from "../App";
import { setSearchResults } from "../redux/userSlice";

const Search = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchResults = useSelector((state) => state.user.searchResults);
  const hasQuery = Boolean(query.trim());

  const updateQuery = (value) => {
    setQuery(value);
    setLoading(Boolean(value.trim()));
    setError("");

    if (!value.trim()) {
      dispatch(setSearchResults([]));
    }
  };

  useEffect(() => {
    const searchTerm = query.trim();
    let cancelled = false;

    if (!searchTerm) return;

    dispatch(setSearchResults([]));

    const timeoutId = window.setTimeout(async () => {
      try {
        const response = await axios.get(`${serverUrl}/api/v1/user/search`, {
          params: { query: searchTerm },
          withCredentials: true,
        });

        if (!Array.isArray(response.data.data)) {
          throw new Error("Search response must contain a users array");
        }

        if (!cancelled) {
          dispatch(setSearchResults(response.data.data));
        }
      } catch (searchError) {
        if (!cancelled) {
          console.error("Search users error:", searchError);
          dispatch(setSearchResults([]));
          setError("Unable to search users. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [dispatch, query]);

  const openProfile = (userName) => {
    navigate(`/profile/${encodeURIComponent(userName)}`);
  };

  return (
    <main className="vybe-page min-h-screen bg-[#09090f] px-4 pb-28 text-white sm:px-6">
      <div className="mx-auto w-full max-w-2xl">
        <header className="flex h-20 items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="text-white"
          >
            <FaArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-semibold">Search</h1>
        </header>

        <label
          htmlFor="user-search"
          className="flex h-12 items-center gap-3 rounded-xl border border-white/10 bg-[#12121a] px-4 focus-within:border-violet-400/70 focus-within:ring-4 focus-within:ring-violet-500/10"
        >
          <IoSearch
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-gray-400"
          />
          <input
            id="user-search"
            type="text"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Search by name or username"
            autoComplete="off"
            className="h-full min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-gray-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateQuery("")}
              aria-label="Clear search"
              className="text-gray-400 hover:text-white"
            >
              <IoClose className="h-5 w-5" />
            </button>
          )}
        </label>

        <section className="mt-6" aria-live="polite">
          {!hasQuery ? (
            <p className="text-sm text-gray-400">Search here...</p>
          ) : loading ? (
            <p className="text-sm text-gray-400">Searching...</p>
          ) : error ? (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          ) : searchResults.length === 0 ? (
            <p className="text-sm text-gray-400">No users found.</p>
          ) : (
            <div className="divide-y divide-gray-800">
              {searchResults.map((user) => (
                <button
                  key={user._id}
                  type="button"
                  onClick={() => openProfile(user.userName)}
                  aria-label={`View ${user.userName || user.name}'s profile`}
                  className="flex w-full items-center gap-3 border-b border-white/5 py-4 text-left transition-colors hover:bg-white/5"
                >
                  <img
                    src={user.profileImage || dp}
                    alt=""
                    className="h-12 w-12 shrink-0 rounded-full object-cover"
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">
                      {user.userName || user.name}
                    </span>
                    <span className="block truncate text-sm text-gray-400">
                      {user.name}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Search;
