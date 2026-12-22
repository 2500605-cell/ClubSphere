
import FeaturedEvents from "../components/FeaturedEvents";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchClubs } from "../features/clubs/clubsSlice";

function Home() {
  const dispatch = useDispatch();

  const { clubs, loading, error } = useSelector(
    (state) => state.clubs
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [joinedClubs, setJoinedClubs] = useState([]);

  useEffect(() => {
    dispatch(fetchClubs());
  }, [dispatch]);

  const categories = [
    "All",
    ...new Set(clubs.map((club) => club.category)),
  ];

  const filteredClubs = clubs.filter((club) => {
    const matchesSearch = club.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || club.category === category;

    return matchesSearch && matchesCategory;
  });

  const handleJoin = (clubId) => {
    setJoinedClubs((previous) =>
      previous.includes(clubId)
        ? previous.filter((id) => id !== clubId)
        : [...previous, clubId]
    );
  };

  return (
    <div className="home-page">

      {/* AIR UNIVERSITY HERO */}
      <section
        className="hero-section"
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(15, 20, 35, 0.92),
              rgba(15, 20, 35, 0.72),
              rgba(15, 20, 35, 0.45)
            ),
            url("/air-university.jpg")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "550px",
        }}
      >
        <div
          className="hero-content"
          style={{ position: "relative", zIndex: 2 }}
        >
          <span className="hero-tag">
            YOUR CAMPUS. YOUR COMMUNITY.
          </span>

          <h1>
            Discover Your
            <br />
            <span className="gradient-text">
              Campus Universe.
            </span>
          </h1>

          <p>
            Find your people, explore exciting student clubs,
            join amazing events, and create unforgettable
            university memories with ClubSphere.
          </p>

          <div className="hero-buttons">
            <Link to="/clubs" className="btn-primary">
              Explore Clubs
            </Link>

            <Link to="/events" className="btn-secondary">
              Discover Events
            </Link>
          </div>

          <div className="hero-note">
            <span className="online-dot"></span>
            Your university community starts here.
          </div>
        </div>

        <div
          className="hero-visual"
          style={{ position: "relative", zIndex: 2 }}
        >
          <div className="hero-glass-card">
            <h3>Find Your Circle</h3>

            <p>
              Connect with people who share your passion.
            </p>

            <div className="mini-tags">
              <span>Technology</span>
              <span>Arts</span>
              <span>Sports</span>
            </div>

            <div className="card-bottom">
              <span>CLUBSPHERE COMMUNITY</span>
              <span className="cyan-text">ACTIVE</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="stats-section">
        <div className="stat-card">
          <span className="stat-icon purple">✦</span>
          <h2>20+</h2>
          <p>Student Clubs</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon cyan">◈</span>
          <h2>50+</h2>
          <p>Campus Events</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon pink">♧</span>
          <h2>500+</h2>
          <p>Student Members</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon purple">✧</span>
          <h2>100+</h2>
          <p>Connections Made</p>
        </div>
      </section>

      {/* FEATURED CLUBS */}
      <section className="featured-section" id="featured-clubs">
        <div className="featured-heading">
          <div>
            <span className="section-label">
              FIND YOUR COMMUNITY
            </span>

            <h2>
              Explore <span className="gradient-text">Clubs</span>
            </h2>

            <p>
              Discover communities that match your interests.
            </p>
          </div>

          <Link to="/clubs" className="view-all">
            View All Clubs →
          </Link>
        </div>

        {/* SEARCH */}
        <div className="club-search">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search clubs by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* CATEGORY FILTERS */}
        <div className="category-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "category-btn selected"
                  : "category-btn"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="club-message">
            <div className="loader"></div>
            <p>Discovering amazing clubs...</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="club-message error-message">
            <p>{error}</p>

            <button
              className="btn-primary"
              onClick={() => dispatch(fetchClubs())}
            >
              Try Again
            </button>
          </div>
        )}

        {/* CLUB CARDS */}
        {!loading && !error && (
          <div className="clubs-grid">
            {filteredClubs.map((club) => {
              const isJoined = joinedClubs.includes(club.id);

              return (
                <div className="club-card" key={club.id}>
                  <div className="club-card-top">
                    <span className="club-icon">
                      {club.icon}
                    </span>

                    <span className="club-category">
                      {club.category}
                    </span>
                  </div>

                  <h3>{club.name}</h3>

                  <p>{club.description}</p>

                  <div className="club-card-footer">
                    <span>
                      {club.members} Members
                    </span>

                    <button
                      className={
                        isJoined
                          ? "join-btn joined"
                          : "join-btn"
                      }
                      onClick={() => handleJoin(club.id)}
                    >
                      {isJoined ? "Joined" : "Join Club"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && !error && filteredClubs.length === 0 && (
          <div className="club-message">
            <p>No clubs found. Try another search or category.</p>
          </div>
        )}
      </section>

      {/* FEATURED EVENTS */}
      <FeaturedEvents />

      {/* INTRODUCTION */}
      <section className="intro-section">
        <span className="section-label">
          THE CLUBSPHERE EXPERIENCE
        </span>

        <h2>
          More Than Just a
          <span className="gradient-text"> University.</span>
        </h2>

        <p>
          University life is about discovering who you are,
          finding your interests, and meeting people who
          inspire you. ClubSphere brings it all together.
        </p>
      </section>

    </div>
  );
}

export default Home;
