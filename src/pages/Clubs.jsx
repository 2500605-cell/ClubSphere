
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
<<<<<<< HEAD
import { Link } from "react-router-dom";
import { fetchClubs } from "../features/clubs/clubsSlice";

const societyImages = {
  Technology:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
  Arts:
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900",
  Sports:
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
  Education:
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900",
  Literature:
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900",
};

function Clubs() {
  const dispatch = useDispatch();

  const { clubs, loading, error, hasLoaded } = useSelector(
    (state) => state.clubs
  );

  useEffect(() => {
    if (!hasLoaded) {
      dispatch(fetchClubs());
    }
  }, [dispatch, hasLoaded]);
=======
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
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683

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
<<<<<<< HEAD
          <article className="club-card society-image-card" key={club.id}>
            <Link
              to={`/societies/${club.id}`}
              className="society-image-link"
            >
              <img
                className="society-card-image"
                src={
                  club.image ||
                  societyImages[club.category] ||
                  "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900"
                }
                alt={`${club.name} society`}
              />
            </Link>

=======
          <article className="club-card" key={club.id}>
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
            <div className="club-card-top">
              <span className="club-icon">
                {club.icon || "✦"}
              </span>
<<<<<<< HEAD

=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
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
<<<<<<< HEAD

              <Link
                to={`/societies/${club.id}`}
                className="join-btn"
              >
                Explore Society
              </Link>
=======
              <span className="club-status">Active Society</span>
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Clubs;
