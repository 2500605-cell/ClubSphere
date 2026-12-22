import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const createEmptyProfile = (user) => ({
  name: user?.name || "",
  studentId: "",
  department: "",
  program: "",
  semester: "",
  phone: "",
  interests: "",
  bio: "",
  photo: "",
});

const compressImage = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const maxWidth = 1200;
        const scale = Math.min(1, maxWidth / image.width);

        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("Could not process this image."));
          return;
        }

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };

      image.onerror = () => {
        reject(new Error("This image could not be opened."));
      };

      image.src = reader.result;
    };

    reader.onerror = () => {
      reject(new Error("Could not read the selected image."));
    };

    reader.readAsDataURL(file);
  });
};

function Profile() {
  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [profile, setProfile] = useState(() =>
    createEmptyProfile(currentUser)
  );

  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [photoLoading, setPhotoLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const storageKey = currentUser?.email
    ? `clubsphere_profile_${currentUser.email.toLowerCase()}`
    : null;

  useEffect(() => {
    if (!storageKey) return;

    try {
      const existingProfile = localStorage.getItem(storageKey);

      if (existingProfile) {
        const parsedProfile = JSON.parse(existingProfile);

        setProfile({
          ...createEmptyProfile(currentUser),
          ...parsedProfile,
          name: parsedProfile.name || currentUser?.name || "",
        });
      } else {
        setProfile(createEmptyProfile(currentUser));
      }
    } catch {
      setProfile(createEmptyProfile(currentUser));
      setError("Your saved profile could not be loaded.");
    }

    setLoaded(true);
  }, [storageKey, currentUser?.name]);

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
    setError("");
  };

  const handlePhotoUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Please select an image smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    try {
      setPhotoLoading(true);
      setError("");

      const compressedImage = await compressImage(file);

      setProfile((previous) => ({
        ...previous,
        photo: compressedImage,
      }));

      setSaved(false);
    } catch (uploadError) {
      setError(uploadError.message || "Image upload failed.");
    } finally {
      setPhotoLoading(false);
      event.target.value = "";
    }
  };

  const handleRemovePhoto = () => {
    setProfile((previous) => ({
      ...previous,
      photo: "",
    }));

    setSaved(false);
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!profile.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!profile.department.trim()) {
      setError("Please enter your department.");
      return;
    }

    if (!profile.semester) {
      setError("Please select your current semester.");
      return;
    }

    try {
      const profileToSave = {
        ...profile,
        name: profile.name.trim(),
        studentId: profile.studentId.trim(),
        department: profile.department.trim(),
        program: profile.program.trim(),
        phone: profile.phone.trim(),
        interests: profile.interests.trim(),
        bio: profile.bio.trim(),
        email: currentUser.email,
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(
        storageKey,
        JSON.stringify(profileToSave)
      );

      setProfile(profileToSave);
      setSaved(true);
      setError("");
    } catch {
      setSaved(false);
      setError(
        "Your profile could not be saved. Your browser storage may be full."
      );
    }
  };

  const initials = profile.name
    ? profile.name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "ST";

  const completionFields = [
    profile.name,
    profile.studentId,
    profile.department,
    profile.program,
    profile.semester,
    profile.phone,
    profile.interests,
    profile.bio,
    profile.photo,
  ];

  const completion = Math.round(
    (completionFields.filter((value) => String(value).trim()).length /
      completionFields.length) *
      100
  );

  if (!loaded) {
    return <p className="profile-loading">Loading your profile...</p>;
  }

  return (
    <section className="profile-page">
      <div className="profile-heading">
        <span className="admin-label">YOUR CAMPUS IDENTITY</span>
        <h1>My Student Profile</h1>
        <p>
          Create and manage your student information and introduce
          yourself to the ClubSphere community.
        </p>
      </div>

      <div className="profile-layout">
        <aside className="profile-preview">
          <div className="profile-avatar">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt="Student profile"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>

          <h2>{profile.name || "Your Name"}</h2>
          <p>{currentUser.email}</p>

          <div className="profile-preview-details">
            <span>
              {profile.department || "Department not added"}
            </span>

            <span>
              {profile.program || "Programme not added"}
            </span>

            <span>
              {profile.semester
                ? `Semester ${profile.semester}`
                : "Semester not added"}
            </span>
          </div>

          <span className="profile-role">STUDENT</span>

          <div className="profile-completion">
            <div className="profile-completion-heading">
              <span>Profile Completion</span>
              <strong>{completion}%</strong>
            </div>

            <div className="profile-progress-track">
              <div
                className="profile-progress-fill"
                style={{ width: `${completion}%` }}
              />
            </div>

            <p>Complete your details to build your student profile.</p>
          </div>
        </aside>

        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="profile-form-heading">
            <div>
              <span className="admin-label">STUDENT INFORMATION</span>
              <h2>Edit Your Profile</h2>
              <p>Your information is saved in this browser.</p>
            </div>
          </div>

          <div className="profile-section-title">
            Personal Information
          </div>

          <label htmlFor="profile-name">Full Name *</label>
          <input
            id="profile-name"
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            maxLength={80}
            required
          />

          <label htmlFor="profile-email">Email Address</label>
          <input
            id="profile-email"
            type="email"
            value={currentUser.email}
            readOnly
            className="profile-readonly"
          />

          <label htmlFor="profile-student-id">Student ID</label>
          <input
            id="profile-student-id"
            name="studentId"
            value={profile.studentId}
            onChange={handleChange}
            placeholder="Enter your university registration ID"
            maxLength={40}
          />

          <label htmlFor="profile-phone">Phone Number</label>
          <input
            id="profile-phone"
            name="phone"
            type="tel"
            value={profile.phone}
            onChange={handleChange}
            placeholder="Enter your contact number"
            maxLength={25}
          />

          <div className="profile-section-title">
            Academic Information
          </div>

          <label htmlFor="profile-department">Department *</label>
          <input
            id="profile-department"
            name="department"
            value={profile.department}
            onChange={handleChange}
            placeholder="e.g. Computer Science"
            maxLength={80}
            required
          />

          <label htmlFor="profile-program">Degree Programme</label>
          <input
            id="profile-program"
            name="program"
            value={profile.program}
            onChange={handleChange}
            placeholder="e.g. Associate Degree in Computer Science"
            maxLength={100}
          />

          <label htmlFor="profile-semester">Current Semester *</label>
          <select
            id="profile-semester"
            name="semester"
            value={profile.semester}
            onChange={handleChange}
            required
          >
            <option value="">Select semester</option>

            {Array.from({ length: 8 }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                Semester {index + 1}
              </option>
            ))}
          </select>

          <div className="profile-section-title">
            About Me
          </div>

          <label htmlFor="profile-interests">Interests</label>
          <input
            id="profile-interests"
            name="interests"
            value={profile.interests}
            onChange={handleChange}
            placeholder="e.g. Programming, photography, sports"
            maxLength={200}
          />

          <label htmlFor="profile-bio">Personal Introduction</label>
          <textarea
            id="profile-bio"
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            rows="5"
            maxLength={500}
            placeholder="Write a short introduction about yourself..."
          />

          <div className="profile-character-count">
            {profile.bio.length}/500 characters
          </div>

          <div className="profile-section-title">
            Profile Picture
          </div>

          <label htmlFor="profile-photo-upload">
            Upload Profile Picture
          </label>

          <input
            id="profile-photo-upload"
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            disabled={photoLoading}
          />

          <p className="profile-upload-help">
            Select JPG, PNG or another supported image format.
            Maximum original file size: 5 MB.
          </p>

          {photoLoading && (
            <p className="profile-upload-help">
              Processing your picture...
            </p>
          )}

          {profile.photo && (
            <button
              type="button"
              className="profile-remove-photo"
              onClick={handleRemovePhoto}
            >
              Remove Profile Picture
            </button>
          )}

          {error && (
            <p className="profile-error" role="alert">
              {error}
            </p>
          )}

          {saved && (
            <p className="profile-success" role="status">
              Your student profile has been saved successfully!
            </p>
          )}

          <button
            type="submit"
            className="btn-primary profile-save"
            disabled={photoLoading}
          >
            Save Student Profile
          </button>
        </form>
      </div>
    </section>
  );
}

export default Profile;