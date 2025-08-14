import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { verifyFirebaseToken } from '../../Helper/VerifyToken'; 
import { logout } from '../../Store/AuthSlice'; 

const LoginProtectedRoute = ({ children }) => {
  const [isValid, setIsValid] = useState(null);
  
  const dispatch = useDispatch();

  useEffect(() => {
    const checkToken = async () => {
      const token = localStorage.getItem('token');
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
  }, [dispatch]);

  if (isValid === null) return <div>Loading...</div>;

  
  return isValid ? <Navigate to="/admin-dashbord" /> : children;
};

export default LoginProtectedRoute;







/*import React from 'react'

import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux';

const LoginprotectedRoute = ({children}) => {

        const isLoggedIn = useSelector((state) => state.auth.isLoggedIn); 
        const token = localStorage.getItem('token') ; 
        console.log(token);
        const reduxToken = useSelector((state) => state.auth.token);
        console.log(reduxToken)
        if (isLoggedIn && token == reduxToken) {
            return <Navigate to={'/admin-dashbord'} />;
        } else {
        return children;
    }
    
  
}

export default LoginprotectedRoute*/