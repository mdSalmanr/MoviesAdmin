import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux"
import { LoginUser } from "../Store/AuthSlice";
import { useSelector } from "react-redux";
import { AuthAction } from "../Store/AuthSlice";





const Login = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state)=>state.auth.loading);
  console.log(loading);
  const [loginUser, setLoginUser] = useState({
    email: "",
    password: "",
  });
  

  const navigate = useNavigate();
  const LoginUserHandler = async (e) => {
    e.preventDefault();
    if (loginUser.email === "" || loginUser.password === "") {
      toast.error("All Fields are required");
      return
    }
    dispatch(AuthAction.setLoading(true))
    try {
      const res = await dispatch(LoginUser(loginUser)).unwrap();
      toast.success("Login Successfully");
      dispatch(AuthAction.setLoading(false))
      setLoginUser({      
        email: "",
        password: "",
      });
      navigate("/admin-dashbord");
      console.log(res)
    } catch (error) {
      toast.error("Error in Login User");
      
    }
    finally{
      dispatch(AuthAction.setLoading(false))
    }

    /*try {
      const response = await axios.post(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyDuP64yfxUHwL1N6EK4fKyFIXf3GuZo1Fk`,
        {
          email: loginUser.email,
          password: loginUser.password,
          returnSecureToken: true,
        }
      );
      const data = response.data;
      dispatch(
        AuthAction.login({ token: data.idToken, email: loginUser.email })
      );
      localStorage.setItem('users',JSON.stringify(data))
      toast.success("Login Successfully");
      navigate("/admin-dashbord");
    } catch (error) {
      toast.error("Error in Login User");
    }
*/
    
  };

  return (
    <div className="flex justify-center items-center h-screen">
      {/* Login Form  */}
      <div className="login_Form bg-pink-500x-1 lg:px-8 py-6 border border-pink-100 rounded-xl shadow-md">
        {/* Top Heading  */}
        <div className="mb-5">
          <h2 className="text-center text-2xl font-bold text-pink-500 ">
            Login
          </h2>
        </div>

        {/* Input Two  */}
        <div className="mb-3">
          <input
            value={loginUser.email}
            onChange={(e) =>
              setLoginUser({
                ...loginUser,
                email: e.target.value,
              })
            }
            type="email"
            placeholder="Email Address"
            className="bg-pink-50 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
          />
        </div>

        {/* Input Three  */}
        <div className="mb-5">
          <input
            value={loginUser.password}
            onChange={(e) =>
              setLoginUser({
                ...loginUser,
                password: e.target.value,
              })
            }
            type="password"
            placeholder="Password"
            className="bg-pink-50 border border-pink-300 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
          />
        </div>

        {/* Signup Button  */}
        <div className="mb-5">
          {!loading ?(<button
            onClick={LoginUserHandler}
            type="button"
            className="bg-pink-500 hover:bg-pink-600 w-full text-white text-center py-2 font-bold rounded-md "
          >
            Login
          </button>):
          <p>Loading...</p>
          
          }
        </div>

        <div>
          <p className="text-black">
            Don't Have an account{" "}
            <Link className=" text-pink-500 font-bold" to={"/"}>
              Signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
