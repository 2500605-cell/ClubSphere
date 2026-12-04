
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchClubs } from "../features/clubs/clubsSlice";

function Clubs() {
  const dispatch = useDispatch();

  const { clubs, loading, error } = useSelector(
    (state) => state.clubs
  );
  const hasLoaded = useSelector(
  (state) => state.clubs.hasLoaded
);

 useEffect(() => {
  if (!hasLoaded) {
    dispatch(fetchClubs());
  }
}, [dispatch, hasLoaded]);

  return (
    <section className="clubs-page">
      <div className="clubs-heading">
        <span className="admin-label">CAMPUS COMMUNITY</span>
        <h1>Explore Societies</h1>
        <p>
          Discover communities, meet new people, and find your place
          at ClubSphere.
        </p>
      </div>

      {loading && (
        <p className="clubs-message">Loading societies...</p>
      )}

      {error && (
        <div className="clubs-message">
          <p>{error}</p>
          <button onClick={() => dispatch(fetchClubs())}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && clubs.length === 0 && (
        <p className="clubs-message">
          No societies available yet. Check back soon!
        </p>
      )}

      <div className="clubs-grid">
        {clubs.map((club) => (
          <article className="club-card" key={club.id}>
            <div className="club-card-top">
              <span className="club-icon">
                {club.icon || "✦"}
              </span>
              <span className="club-category">
                {club.category}
              </span>
            </div>

            <h2>{club.name}</h2>

            <p className="club-description">
              {club.description}
            </p>

            <div className="club-card-footer">
              <span>
                <strong>{club.members || 0}</strong> Members
              </span>
              <span className="club-status">Active Society</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Clubs;
