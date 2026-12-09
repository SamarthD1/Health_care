import React from "react";
import { FaUserMd } from "react-icons/fa";
import { useSelector } from "react-redux";
import "./CommonCSS.css";

const Topbar = () => {
  const {
    data: { user },
  } = useSelector((state) => state.auth);

  const roleLabel = user?.userType
    ? `${user.userType.charAt(0).toUpperCase()}${user.userType.slice(1)} Portal`
    : "Healthcare Portal";

  return (
    <>
      <div className="MainDiv">
        <div className="Hideshow">
          <h2>E-Health Management Hub</h2>
          <span
            style={{
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "#0f4c81",
              backgroundColor: "#e0effe",
              padding: "0.25rem 0.7rem",
              borderRadius: "999px",
            }}
          >
            {roleLabel}
          </span>
        </div>
        <div className="SearchDiv">
          <input type="search" placeholder="Search Patient By Health ID..." />
        </div>
        <div className="IconsDiv">
          <FaUserMd className="Icons user" />
        </div>
      </div>
    </>
  );
};

export default Topbar;
