import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../../styles/Bhanuka_css_files/Profile.css";
import conductorProfilePhoto from "../../assets/Images/IMG_7996.JPG.jpeg";

const initialProfile = {
  fullName: "Kavindu Perera",
  email: "kavindu.perera@kuppiconnect.com",
  phone: "+94 77 123 4567",
  specialization: "Software Engineering",
  joinedDate: "2025-11-08",
  location: "Colombo",
  languages: "English, Sinhala",
  availability: "Weekdays after 6:00 PM",
  bio: "Helping students learn complex software topics through simple, practical, and energetic sessions.",
  skills: ["OOP", "Web Development", "Database Systems", "Software Design", "System Analysis"],
  metrics: [
    { label: "Sessions Conducted", value: 42 },
    { label: "Active Students", value: 138 },
    { label: "Average Rating", value: "4.9/5" },
  ],
  tagline: "Teach with clarity. Lead with confidence.",
  photo: conductorProfilePhoto,
};

const Profile = () => {
  const [profile, setProfile] = useState(initialProfile);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [draftProfile, setDraftProfile] = useState(initialProfile);

  const openEditModal = () => {
    setDraftProfile(profile);
    setIsEditOpen(true);
  };

  const closeEditModal = () => {
    setIsEditOpen(false);
  };

  const handleDraftChange = (field) => (event) => {
    setDraftProfile((previous) => ({
      ...previous,
      [field]: event.target.value,
    }));
  };

  const handleSaveProfile = (event) => {
    event.preventDefault();

    const normalizedSkills = draftProfile.skills
      .map((entry) => entry.trim())
      .filter(Boolean);

    setProfile({
      ...draftProfile,
      skills: normalizedSkills,
    });
    setIsEditOpen(false);
    window.alert("Profile updated successfully!");
  };

  const draftSkills = Array.isArray(draftProfile.skills)
    ? draftProfile.skills.join(", ")
    : "";

  return (
    <div className="conductor-profile-page">
      <div className="conductor-profile-glow conductor-profile-glow-one" aria-hidden="true" />
      <div className="conductor-profile-glow conductor-profile-glow-two" aria-hidden="true" />

      <nav className="conductor-profile-navbar" aria-label="Profile page navigation">
        <div className="conductor-profile-brand">Kuppi Conductor</div>
        <div className="conductor-profile-links">
          <NavLink to="/home" className={({ isActive }) => `conductor-profile-link ${isActive ? "active" : ""}`}>
            Dashboard
          </NavLink>
        </div>
      </nav>

      <header className="conductor-profile-header">
        <p className="conductor-profile-kicker">Conductor Area</p>
        <h1>Conductor Profile</h1>
        <p>{profile.tagline}</p>
      </header>

      <section className="conductor-profile-card">
        <div className="conductor-profile-hero">
          <div className="conductor-profile-avatar">
            {profile.photo ? (
              <img className="conductor-profile-avatar-image" src={profile.photo} alt={profile.fullName} />
            ) : (
              profile.fullName.charAt(0)
            )}
          </div>

          <div className="conductor-profile-meta">
            <h2>{profile.fullName}</h2>
            <p>{profile.specialization}</p>
            <div className="conductor-profile-badges">
              <span>{profile.location}</span>
              <span>{profile.availability}</span>
            </div>
          </div>

          <button
            type="button"
            className="conductor-profile-edit-icon-btn"
            aria-label="Edit profile"
            onClick={openEditModal}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25Zm2.92 2.33H5v-.92l9.06-9.06.92.92-9.06 9.06ZM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.13 1.13 3.75 3.75 1.13-1.13Z" />
            </svg>
            Edit Profile
          </button>
        </div>

        <div className="conductor-profile-stats" aria-label="Conductor summary metrics">
          {profile.metrics.map((item) => (
            <article key={item.label} className="conductor-profile-stat-card">
              <p>{item.label}</p>
              <h3>{item.value}</h3>
            </article>
          ))}
        </div>

        <div className="conductor-profile-content-grid">
          <div className="conductor-profile-panel contact-panel">
            <h3>Contact Details</h3>
            <div className="conductor-profile-grid">
              <article className="conductor-profile-item">
                <h4>Email</h4>
                <p>{profile.email}</p>
              </article>

              <article className="conductor-profile-item">
                <h4>Phone</h4>
                <p>{profile.phone}</p>
              </article>

              <article className="conductor-profile-item">
                <h4>Location</h4>
                <p>{profile.location}</p>
              </article>

              <article className="conductor-profile-item">
                <h4>Joined Date</h4>
                <p>{profile.joinedDate}</p>
              </article>

              <article className="conductor-profile-item">
                <h4>Languages</h4>
                <p>{profile.languages}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {isEditOpen && (
        <div className="conductor-profile-modal-backdrop" role="dialog" aria-modal="true" aria-label="Edit profile">
          <form className="conductor-profile-modal-sheet" onSubmit={handleSaveProfile}>
            <h3>Edit Profile</h3>
            <p>Update your conductor information and save changes.</p>

            <div className="conductor-profile-modal-grid">
              <label htmlFor="profile-fullname">Full Name</label>
              <input id="profile-fullname" value={draftProfile.fullName} onChange={handleDraftChange("fullName")} required />

              <label htmlFor="profile-email">Email</label>
              <input id="profile-email" type="email" value={draftProfile.email} onChange={handleDraftChange("email")} required />

              <label htmlFor="profile-phone">Phone</label>
              <input id="profile-phone" value={draftProfile.phone} onChange={handleDraftChange("phone")} required />

              <label htmlFor="profile-specialization">Specialization</label>
              <input
                id="profile-specialization"
                value={draftProfile.specialization}
                onChange={handleDraftChange("specialization")}
                required
              />

              <label htmlFor="profile-location">Location</label>
              <input id="profile-location" value={draftProfile.location} onChange={handleDraftChange("location")} required />

              <label htmlFor="profile-languages">Languages</label>
              <input id="profile-languages" value={draftProfile.languages} onChange={handleDraftChange("languages")} required />

              <label htmlFor="profile-availability">Availability</label>
              <input
                id="profile-availability"
                value={draftProfile.availability}
                onChange={handleDraftChange("availability")}
                required
              />

              <label htmlFor="profile-tagline">Tagline</label>
              <input id="profile-tagline" value={draftProfile.tagline} onChange={handleDraftChange("tagline")} required />

              <label htmlFor="profile-skills">Skills (comma separated)</label>
              <input
                id="profile-skills"
                value={draftSkills}
                onChange={(event) =>
                  setDraftProfile((previous) => ({
                    ...previous,
                    skills: event.target.value.split(","),
                  }))
                }
              />

              <label htmlFor="profile-bio">Bio</label>
              <textarea id="profile-bio" rows="4" value={draftProfile.bio} onChange={handleDraftChange("bio")} required />
            </div>

            <div className="conductor-profile-modal-actions">
              <button type="button" className="conductor-profile-modal-btn secondary" onClick={closeEditModal}>
                Cancel
              </button>
              <button type="submit" className="conductor-profile-modal-btn primary">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Profile;
