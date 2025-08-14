import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

import { registerUser } from "../Store/AuthSlice";

import axios from "axios";
import { addDoc } from "firebase/firestore";

import { Link } from "react-router-dom";

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [signUpUser, setSignUpUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin",
  });
  const UserSignupFunction = async (e) => {
    e.preventDefault();
    if (!signUpUser.name || !signUpUser.email || !signUpUser.password) {
      toast.error("All Fields are required");
      return;
    }
    try {
      await dispatch(registerUser(signUpUser)).unwrap();
      toast.success("User Created Successfully");
      setSignUpUser({
        name: "",
        email: "",
        password: "",
        role: "admin",
      });
      navigate('/login')
    } catch (error) {
      toast.error("Error in Creating User");
    }



   /* try {
      const response = await axios.post(
        `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyDuP64yfxUHwL1N6EK4fKyFIXf3GuZo1Fk`,
        {
          email: signUpUser.email,
          password: signUpUser.password,
          returnSecureToken: true,
        }
      );

      const data = response.data;

      const user = {
        name: signUpUser.name,
        email: signUpUser.email,
        uid: data.localId, // UID from Firebase REST API response
        role: signUpUser.role,
        password: signUpUser.password,
        time: Timestamp.now(),
        date: new Date().toLocaleString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      };

      const userCollection = collection(db, "user");
      await addDoc(userCollection, user);
      localStorage.setItem("users", JSON.stringify(user));

      setSignUpUser({
        name: "",
        email: "",
        password: "",
        role: "admin",
      });
      toast.success("User Created Successfully");
      navigate("/login");
    } catch (error) {
      console.error(error);

      toast.error("Error in Creating User");
    }*/
  };

  return (
    <div className="flex justify-center items-center h-screen">
      {/* Login Form  */}
      <div className="login_Form bg-pink-50 px-1 lg:px-8 py-6 border border-pink-100 rounded-xl shadow-md">
        {/* Top Heading  */}
        <div className="mb-5">
          <h2 className="text-center text-2xl font-bold text-pink-500 ">
            Signup
          </h2>
        </div>

        {/* Input One  */}
        <div className="mb-3">
          <input
            value={signUpUser.name}
            onChange={(e) =>
              setSignUpUser({
                ...signUpUser,
                name: e.target.value,
              })
            }
            type="text"
            placeholder="Full Name"
            className="bg-pink-50 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
          />
        </div>

        {/* Input Two  */}
        <div className="mb-3">
          <input
            value={signUpUser.email}
            onChange={(e) =>
              setSignUpUser({
                ...signUpUser,
                email: e.target.value,
              })
            }
            type="email"
            placeholder="Email Address"
            className="bg-pink-50 border border-pink-400 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
          />
        </div>

        {/* Input Three  */}
        <div className="mb-5">
          <input
            value={signUpUser.password}
            onChange={(e) =>
              setSignUpUser({
                ...signUpUser,
                password: e.target.value,
              })
            }
            type="password"
            placeholder="Password"
            className="bg-pink-50 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
          />
        </div>

        {/* Signup Button  */}
        <div className="mb-5">
          <button
            onClick={UserSignupFunction}
            type="button"
            className="bg-pink-500 hover:bg-pink-600 w-full text-white text-center py-2 font-bold rounded-md "
          >
            Signup
          </button>
        </div>

        <div>
          <h6 className="text-black">
            Have an account{" "}
            <Link className=" text-pink-500 font-bold" to={"/login"}>
              Login
            </Link>
          </h6>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
