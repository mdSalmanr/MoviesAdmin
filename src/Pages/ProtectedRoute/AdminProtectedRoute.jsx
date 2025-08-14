import React, { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { verifyFirebaseToken } from "../../Helper/VerifyToken";
import { logout } from "../../Store/AuthSlice"; 
import toast from "react-hot-toast";

const AdminProtectedRoute = ({ children }) => {
  const [isValid, setIsValid] = useState(null);
  
  const dispatch = useDispatch();

  useEffect(() => {
  
   
    const checkToken = async () => {
      const token = localStorage.getItem("token");
     if (!token) {
        setIsValid(false);
        return;
      }

      const result = await verifyFirebaseToken(token);

      if (result) {
        setIsValid(true);
      } else {
        dispatch(logout());
        setIsValid(false);
      }
    };

    checkToken();
  }, [ dispatch]);

  if (isValid === null) return <div>Loading...</div>;

  return isValid ? children : <Navigate to="/login" />;
};

export default AdminProtectedRoute;

