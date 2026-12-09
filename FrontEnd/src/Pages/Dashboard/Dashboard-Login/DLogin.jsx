import React, { useState } from "react";
import { Radio } from "antd";
import banner from "../../../img/banner.png";
import admin from "../../../img/admin.jpg";
import "./DLogin.css";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  AdminLogin,
  DoctorLogin,
  forgetPassword,
  patientLogin,
} from "../../../Redux/auth/action";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Drawer } from "antd";
const notify = (text) => toast(text);

const DLogin = () => {
  const [open, setOpen] = useState(false);
  console.log(open);

  const toSignUp = () => {
    return navigate("/signup");
  };

  const onClose = () => {
    setOpen(false);
  };

  // ************************************************
  const [Loading, setLoading] = useState(false);
  const [placement, setPlacement] = useState("Patient");
  const [formValue, setFormValue] = useState({
    ID: "",
    password: "",
  });
  const dispatch = useDispatch();

  const Handlechange = (e) => {
    setFormValue({ ...formValue, [e.target.name]: e.target.value });
  };
  const navigate = useNavigate();
  const handleLoginResponse = (res) => {
    setLoading(false);
    if (!res) {
      return notify("Unable to reach server. Please try again.");
    }
    if (res.message === "Successful") {
      notify("Login Successful");
      return navigate("/dashboard");
    }
    if (res.message === "Wrong credentials") {
      return notify("Wrong credentials");
    }
    return notify("Something went Wrong, Please Try Again");
  };

  const HandleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    if (formValue.ID !== "" && formValue.password !== "") {
      if (placement === "Patient") {
        dispatch(patientLogin(formValue)).then(handleLoginResponse);
      } else if (placement === "Doctor") {
        let data = {
          ...formValue,
          docID: formValue.ID,
        };
        dispatch(DoctorLogin(data)).then(handleLoginResponse);
      } else if (placement === "Admin") {
        let data = {
          ...formValue,
          adminID: formValue.ID,
        };
        dispatch(AdminLogin(data)).then(handleLoginResponse);
      }
    }
  };

  const placementChange = (e) => {
    setPlacement(e.target.value);
  };

  const [ForgetPassword, setForgetPassword] = useState({
    type: "",
    email: "",
  });

  const HandleForgetPassword = (e) => {
    setForgetPassword({ ...ForgetPassword, [e.target.name]: e.target.value });
  };

  const [forgetLoading, setforgetLoading] = useState(false);

  const HandleChangePassword = () => {
    if (ForgetPassword.type === "") {
      return notify("Please Fill all Details");
    }
    setforgetLoading(true);
    dispatch(forgetPassword(ForgetPassword)).then((res) => {
      if (res.message === "User not found") {
        setforgetLoading(false);
        return notify("User Not Found");
      }
      setForgetPassword({
        type: "",
        email: "",
      });
      onClose();
      setforgetLoading(false);
      return notify("Account Details Send");
    });
  };

  return (
    <>
      <ToastContainer />

      <div className="mainLoginPage">
        <div className="leftside">
          <span className="loginBrandBadge">E-Health Management Hub</span>
          <h2 className="loginHeroTitle">
            Modern Healthcare Operations, Unified.
          </h2>
          <p className="loginHeroSubtitle">
            Manage patient appointments, clinical vitals, prescriptions, and
            verified PDF medical reports in one secure portal.
          </p>
          <div className="loginFeatureRow">
            <span className="loginFeaturePill">Patient &amp; Doctor Portals</span>
            <span className="loginFeaturePill">Instant Scheduling</span>
            <span className="loginFeaturePill">PDF Clinical Reports</span>
          </div>
          <img src={banner} alt="Healthcare professionals illustration" />
        </div>
        <div className="rightsideWrapper">
          <div className="rightside">
            <h1>Welcome Back</h1>
            <p className="loginSubheading">
              Select your role and sign in to continue
            </p>
          <div>
            <Radio.Group
              value={placement}
              onChange={placementChange}
              className={"radiogroup"}
            >
              <Radio.Button value="Patient" className={"radiobutton"}>
                Patient
              </Radio.Button>
              <Radio.Button value="Doctor" className={"radiobutton"}>
                Doctor
              </Radio.Button>
              <Radio.Button value="Admin" className={"radiobutton"}>
                Admin
              </Radio.Button>
            </Radio.Group>
          </div>
          <div className="Profileimg">
            <img src={admin} alt="profile" />
          </div>
          <div>
            <form onSubmit={HandleSubmit}>
              <label htmlFor="login-id" style={{ display: "block", textAlign: "left", fontSize: "0.875rem", fontWeight: 600, color: "#475569" }}>
                {placement} ID
              </label>
              <input
                id="login-id"
                type="text"
                inputMode="numeric"
                autoComplete="username"
                name="ID"
                placeholder={`Enter ${placement} ID`}
                value={formValue.ID}
                onChange={Handlechange}
                required
              />
              <label htmlFor="login-password" style={{ display: "block", textAlign: "left", fontSize: "0.875rem", fontWeight: 600, color: "#475569" }}>
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                name="password"
                placeholder="Enter password"
                value={formValue.password}
                onChange={Handlechange}
                required
              />
              <button type="submit" disabled={Loading}>
                {Loading ? "Signing in..." : "Sign In"}
              </button>
              {/* <p style={{ marginTop: "10px" }}>
                Forget Password?{" "}
                <span
                  style={{ color: "blue", cursor: "pointer" }}
                  onClick={showDrawer}
                >
                  Get it on Email !
                </span>
              </p> */}
              {placement === "Patient" ? (
                <p style={{ marginTop: "10px" }}>
                  New here?{" "}
                  <span
                    style={{ color: "blue", cursor: "pointer" }}
                    onClick={toSignUp}
                  >
                    Sign up!
                  </span>
                </p>
              ) : null}

              {/* ********************************************************* */}
              <Drawer
                title="Forget Password"
                placement="left"
                onClose={onClose}
                open={open}
              >
                <div>
                  <label style={{ fontSize: "18px" }}>Choose Type</label>

                  <select
                    name="type"
                    value={ForgetPassword.type}
                    onChange={HandleForgetPassword}
                    required
                  >
                    <option value="">User Type</option>
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "18px" }}>
                    Enter Email
                  </label>
                  <input
                    type="email"
                    placeholder="example@mail.com"
                    name="email"
                    value={ForgetPassword.email}
                    onChange={HandleForgetPassword}
                    required
                    style={{
                      width: "100%",
                      height: "3rem",
                      borderRadius: "5px",
                      border: "none",
                      backgroundColor: "#bce0fb",
                      fontSize: "18px",
                      marginTop: "10px",
                      paddingLeft: "10px",
                    }}
                  />
                </div>

                <button
                  style={{
                    width: "50%",
                    margin: " 20px auto",
                    display: "flex",
                    padding: "10px",
                    fontSize: "18px",
                    backgroundColor: "#ff9f9f",
                    border: "none",
                    borderRadius: "7px",
                    cursor: "pointer",
                    justifyContent: "center",
                  }}
                  onClick={HandleChangePassword}
                >
                  {forgetLoading ? "Loading..." : " Send Mail"}
                </button>
              </Drawer>
            </form>
          </div>
        </div>
        </div>
      </div>
    </>
  );
};

export default DLogin;
