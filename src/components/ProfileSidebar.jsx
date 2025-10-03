// ProfileSidebar.jsx
import { useEffect, useState } from "react";
import "../css/ProfileSidebar.css";

function ProfileSidebar({ isOpen, onClose }) {
    const [user, setUser] = useState(null);
    const baseURL = import.meta.env.VITE_API_URL

    useEffect(() => {
        if (isOpen) {
            fetch(`${baseURL}/user/`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("access")}` // if using JWT
                }
            })
                .then(res => res.json())
                .then(data => {
                    setUser(data);
                })
                .catch(err => console.error("Error fetching user info:", err));
        }
    }, [isOpen]);

    return (
        <>
            <div className={`sidebar-overlay ${isOpen ? "active" : ""}`} onClick={onClose}></div>

            <div className={`profile-sidebar ${isOpen ? "open" : ""}`}>
                <button className="close-btn" onClick={onClose}>×</button>

                <h2 className="user-profile-heading">My Profile</h2>
                {user ? (
                    <div className="profile-info">
                        <p><strong>Username:</strong> {user.username}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        
                    </div>
                ) : (
                    <p>Loading...</p>
                )}

                <button
                    className="logout-btn"
                    onClick={() => {
                        localStorage.clear();
                        window.location.href = "/login";
                    }}
                >
                    Logout
                </button>
            </div>
        </>
    );
}

export default ProfileSidebar;
