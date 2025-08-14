import {configureStore} from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";
import ticketsReducer from "./TicketSlice";
import productsReducer from "./MovieSlice";



const store  = configureStore({
    reducer:{auth:authReducer,movieSlice:productsReducer,ticket:ticketsReducer}
})
export default store;
