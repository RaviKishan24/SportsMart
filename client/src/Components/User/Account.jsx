import React, { useEffect, useState } from "react";
import "./Account.css";
import { useDispatch, useSelector } from "react-redux";
import { getUserAction, logoutAction } from "../../redux/actions/user";
import Wishlist from "./Wishlist";
import Address from "./Address";
import Orders from "./Orders";
import { useNavigate } from "react-router-dom";

function Account() {
  const [activeSection, setActiveSection] = useState("profile");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.userGS.user);
  const isLoading = useSelector((store) => store.userGS.isLoading);

  const getProfilePic = (imageURL) => {
    if (!imageURL) return "";
    return imageURL.replace("/upload", "/upload/w_200,h_200,c_thumb,g_face");
  };

  const formattedDOB = user?.dob
    ? new Date(user.dob).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

  const handleLogout = () => {
    dispatch(logoutAction(navigate));
    setShowLogoutModal(false);
  };

  useEffect(() => {
    dispatch(getUserAction());
  }, [dispatch]);

  const sections = [
    { key: "profile", label: "Profile", icon: "fa-user-circle" },
    { key: "Orders", label: "Your Orders", icon: "fa-box-open" },
    { key: "wishlist", label: "Wishlist", icon: "fa-heart" },
    { key: "Address", label: "Addresses", icon: "fa-map-marker-alt" },
  ];

  return (
    <div className="account-shell">
     

      <div className="account-page">
        <aside className="account-sidebar">
          <ul>
            {sections.map((s) => (
              <li
                key={s.key}
                className={activeSection === s.key ? "active" : ""}
                onClick={() => setActiveSection(s.key)}
              >
                <i className={`fas ${s.icon}`}></i>
                <span>{s.label}</span>
              </li>
            ))}
            <li
              className="logout-item"
              onClick={() => setShowLogoutModal(true)}
            >
              <i className="fas fa-sign-out-alt"></i>
              <span>Logout</span>
            </li>
          </ul>
        </aside>

        <main className="account-content">
          {activeSection === "profile" && (
            <div className="user_data">
              <h2 className="user_data-title">User Profile</h2>

              {isLoading && !user ? (
                <p className="user_data-loading">Loading…</p>
              ) : (
                <>
                  <img
                    src={getProfilePic(user?.profilePic) || undefined}
                    alt="profile"
                    className="profilePIC"
                  />
                  <div className="user_data-grid">
                    <p><strong>Name:</strong> {user?.name || "—"}</p>
                    <p><strong>Email:</strong> {user?.email || "—"}</p>
                    <p><strong>Mobile:</strong> {user?.mobile || "—"}</p>
                    <p><strong>Date of Birth:</strong> {formattedDOB}</p>
                    <p><strong>Gender:</strong> {user?.gender || "—"}</p>
                  </div>
                  <button className="btn-edit-profile">Edit Profile</button>
                </>
              )}
            </div>
          )}

          {activeSection === "wishlist" && <Wishlist />}
          {activeSection === "Address" && <Address />}
          {activeSection === "Orders" && <Orders />}
        </main>
      </div>

      {showLogoutModal && (
        <div className="logout-main" onClick={() => setShowLogoutModal(false)}>
          <div className="logout-content" onClick={(e) => e.stopPropagation()}>
            <p className="logout-question">Are you sure you want to logout?</p>
            <div className="logout-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Account;