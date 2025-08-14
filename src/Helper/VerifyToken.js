import axios from "axios";

export const verifyFirebaseToken = async (token) => {
  try {
    const response = await axios.post(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyDuP64yfxUHwL1N6EK4fKyFIXf3GuZo1Fk`,{
        idToken:token
      }
     
    );
    return response.data && response.data.users; 
  } catch (error) {
    return false; 
  }
};
