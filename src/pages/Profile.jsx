
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Profile() {
  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: currentUser?.name || "",
    department: "",
    semester: "",
    bio: "",
    interests: "",
    photo: "",
  });

  useEffect(() => {
    if (!currentUser?.email) return;

    const storageKey = `clubsphere_profile_${currentUser.email}`;
    const existingProfile = localStorage.getItem(storageKey);

    if (existingProfile) {
      try {
        setProfile(JSON.parse(existingProfile));
      } catch {
        console.error("Could not load student profile.");
      }
    }
  }, [currentUser]);

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storageKey = `clubsphere_profile_${currentUser.email}`;

    localStorage.setItem(storageKey, JSON.stringify(profile));

    setSaved(true);
  };

  const handleRemovePhoto = () => {
    setProfile((previous) => ({
      ...previous,
      photo: "",
    }));

    setSaved(false);
  };

  const initials = profile.name
    ? profile.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "ST";

  return (
    <section className="profile-page">
      <div className="profile-heading">
        <span className="admin-label">YOUR CAMPUS IDENTITY</span>
        <h1>My Profile</h1>
        <p>
          Tell your campus community a little more about yourself.
        </p>
      </div>

      <div className="profile-layout">
        <aside className="profile-preview">
          <div className="profile-avatar">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt="Your profile"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>

          <h2>{profile.name || "Your Name"}</h2>
          <p>{currentUser.email}</p>

          <div className="profile-preview-details">
            <span>{profile.department || "Department not added"}</span>
            <span>
              {profile.semester
                ? `Semester ${profile.semester}`
                : "Semester not added"}
            </span>
          </div>

          <span className="profile-role">
            {currentUser.role}
          </span>
        </aside>

        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="profile-form-heading">
            <div>
              <h2>Edit Your Information</h2>
              <p>Keep your student profile up to date.</p>
            </div>
          </div>

          <label htmlFor="profile-name">Full Name</label>
          <input
            id="profile-name"
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label htmlFor="profile-photo">Profile Picture URL</label>
          <input
            id="profile-photo"
            name="photo"
            type="url"
            value={profile.photo}
            onChange={handleChange}
            placeholder="Paste an image URL"
          />

          <button
            type="button"
            className="profile-remove-photo"
            onClick={handleRemovePhoto}
          >
            Remove Profile Picture
          </button>

          <label htmlFor="profile-department">Department</label>
          <input
            id="profile-department"
            name="department"
            value={profile.department}
            onChange={handleChange}
            placeholder="e.g. Computer Science"
          />

          <label htmlFor="profile-semester">Current Semester</label>
          <select
            id="profile-semester"
            name="semester"
            value={profile.semester}
            onChange={handleChange}
          >
            <option value="">Select semester</option>
            {Array.from({ length: 8 }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                Semester {index + 1}
              </option>
            ))}
          </select>

          <label htmlFor="profile-interests">Interests</label>
          <input
            id="profile-interests"
            name="interests"
            value={profile.interests}
            onChange={handleChange}
            placeholder="e.g. Coding, photography, sports"
          />

          <label htmlFor="profile-bio">About Me</label>
          <textarea
            id="profile-bio"
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            rows="5"
            placeholder="Write a little introduction about yourself..."
          />

          {saved && (
            <p className="profile-success">
              Your profile has been saved successfully!
            </p>
          )}

          <button type="submit" className="btn-primary profile-save">
            Save Profile
          </button>
        </form>
      </div>
    </section>
  );
}

export default Profile;
