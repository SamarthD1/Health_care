import React, { useState } from "react";
import { AiOutlineUserAdd } from "react-icons/ai";
import { FaAmbulance } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { BsBookmarkPlus, BsFillBookmarkCheckFill } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { TbReportMedical } from "react-icons/tb";
import { Link, useLocation } from "react-router-dom";
import { ImMenu } from "react-icons/im";
import { FiLogOut } from "react-icons/fi";
import { RiAdminLine } from "react-icons/ri";
import { MdDashboardCustomize } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { authLogout } from "../../../../Redux/auth/action";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const dispatch = useDispatch();
  const location = useLocation();

  const {
    data: { user },
  } = useSelector((state) => state.auth);

  function toggle() {
    setIsOpen(!isOpen);
  }

  const getLinkClass = (path) =>
    location.pathname === path ? "link active" : "link";

  return (
    <>
      <div>
        <div style={{ width: isOpen ? "230px" : "74px" }} className={`sidebar`}>
          <div className="top_section">
            <h1 style={{ display: isOpen ? "block" : "none" }} className="logo">
              E-Health
            </h1>
            <div
              style={{ marginLeft: isOpen ? "12px" : "0px" }}
              className="bars"
            >
              <ImMenu onClick={toggle} style={{ cursor: "pointer" }} />
            </div>
          </div>
          <div className="bottomSection">
            <Link className={getLinkClass("/dashboard")} to={"/dashboard"}>
              <div className="icon">
                <MdDashboardCustomize className="mainIcon" />
              </div>
              <div
                style={{ display: isOpen ? "block" : "none" }}
                className="link_text"
              >
                DashBoard
              </div>
            </Link>
            {user?.userType === "patient" ? (
              <>
                <Link
                  className={getLinkClass("/patientprofile")}
                  to={"/patientprofile"}
                >
                  <div className="icon">
                    <CgProfile className="mainIcon" />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    Profile
                  </div>
                </Link>
                <Link
                  className={getLinkClass("/bookappointment")}
                  to={"/bookappointment"}
                >
                  <div className="icon">
                    <BsBookmarkPlus className="mainIcon" />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    Book Appointment
                  </div>
                </Link>
              </>
            ) : null}
            {user?.userType === "admin" ? (
              <>
                <Link
                  className={getLinkClass("/addoctor")}
                  to={"/addoctor"}
                >
                  <div className="icon">
                    <AiOutlineUserAdd className="mainIcon" />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    Add Doctor
                  </div>
                </Link>
                <Link
                  className={getLinkClass("/addadmin")}
                  to={"/addadmin"}
                >
                  <div className="icon">
                    <RiAdminLine
                      className="mainIcon"
                      style={{ color: "white" }}
                    />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    Add Admin
                  </div>
                </Link>
                <Link
                  className={getLinkClass("/addambulance")}
                  to={"/addambulance"}
                >
                  <div className="icon">
                    <FaAmbulance className="mainIcon" />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    Add AMBU
                  </div>
                </Link>
                <Link
                  className={getLinkClass("/adminprofile")}
                  to={"/adminprofile"}
                >
                  <div className="icon">
                    <CgProfile className="mainIcon" />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    Profile
                  </div>
                </Link>
              </>
            ) : null}
            {user?.userType === "doctor" ? (
              <>
                <Link
                  className={getLinkClass("/doctorprofile")}
                  to={"/doctorprofile"}
                >
                  <div className="icon">
                    <CgProfile className="mainIcon" />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    Profile
                  </div>
                </Link>
                <Link
                  className={getLinkClass("/patientdetails")}
                  to={"/patientdetails"}
                >
                  <div className="icon">
                    <FaUsers className="mainIcon" />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    Patients
                  </div>
                </Link>
              </>
            ) : null}

            {user?.userType !== "admin" ? (
              <>
                <Link
                  className={getLinkClass("/checkappointment")}
                  to={"/checkappointment"}
                >
                  <div className="icon">
                    <BsFillBookmarkCheckFill className="mainIcon" />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    My Appointments
                  </div>
                </Link>
                <Link className={getLinkClass("/reports")} to={"/reports"}>
                  <div className="icon">
                    <TbReportMedical className="mainIcon" />
                  </div>
                  <div
                    style={{ display: isOpen ? "block" : "none" }}
                    className="link_text"
                  >
                    Reports
                  </div>
                </Link>
              </>
            ) : null}

            <Link
              className="LogOutPath link"
              onClick={() => {
                dispatch(authLogout());
              }}
              to={"/"}
            >
              <div className="icon">
                <FiLogOut />
              </div>
              <div
                style={{ display: isOpen ? "block" : "none" }}
                className="link_text"
              >
                Logout
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
