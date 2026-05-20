import { configureStore } from "@reduxjs/toolkit"
import { userReducer } from "./reducers/user"
import { productReducer } from "./reducers/product";
import cartReducer from "./reducers/cart";
import { adminReducer } from "./reducers/admin";
import { singleProductReducer } from "./reducers/singleProduct";
const myStore = new configureStore({
    reducer: {
        userGS: userReducer,
        productGS: productReducer,
        cartGS: cartReducer,
        adminGS: adminReducer,
        singleProductGS: singleProductReducer
    }
});
export default myStore;