import {
    ADD_TO_WISHLIST_FAILURE, ADD_TO_WISHLIST_REQUEST, ADD_TO_WISHLIST_SUCCESS,
    FETCH_WISHLIST_PRODUCT_REQUEST, FETCH_WISHLIST_PRODUCT_SUCCESS, FETCH_CART_PRODUCT_FAILURE

} from "../constants/cart";
import {
    REGISTER_USER_REQUEST, REGISTER_USER_SUCCESS, REGISTER_USER_FAILURE,
    OTP_VERIFICATION_REQUEST, OTP_VERIFICATION_SUCCESS, OTP_VERIFICATION_FAILURE,
    LOGIN_USER_REQUEST, LOGIN_USER_SUCCESS, LOGIN_USER_FAILURE, RESET_USER_FLAGS,
    VERIFY_OTP_REQUEST, VERIFY_OTP_SUCCESS, VERIFY_OTP_FAILURE,
    UPDATE_PASSWORD_REQUEST, UPDATE_PASSWORD_SUCCESS, UPDATE_PASSWORD_FAILURE,
    SEND_OTP_SUCCESS, SEND_OTP_FAILURE, SEND_OTP_REQUEST,
    LOGOUT_USER_REQUEST, LOGOUT_USER_FAILURE, LOGOUT_USER_SUCCESS,
    GET_USER_REQUEST, GET_USER_FAILURE, GET_USER_SUCCESS,
    ADD_ADDRESS_REQUEST, ADD_ADDRESS_SUCCESS, ADD_ADDRESS_FAILURE,
    GET_ADDRESS_REQUEST, GET_ADDRESS_FAILURE, GET_ADDRESS_SUCCESS,
    PLACE_ORDER_REQUEST, PLACE_ORDER_FAILURE, PLACE_ORDER_SUCCESS
} from "../constants/user";

const userInitialState = {
    user: null,
    success: "",
    failure: "",
    isLoading: false,
    error: null,
    authChecked: false,
}


export const userReducer = (state = userInitialState, action) => {
    switch (action.type) {

        // ---- REQUEST group ----
        case REGISTER_USER_REQUEST:
        case OTP_VERIFICATION_REQUEST:
        case LOGIN_USER_REQUEST:
        case SEND_OTP_REQUEST:
        case VERIFY_OTP_REQUEST:
        case UPDATE_PASSWORD_REQUEST:
        case LOGOUT_USER_REQUEST:
        case GET_USER_REQUEST:
        case ADD_ADDRESS_REQUEST:
        case GET_ADDRESS_REQUEST:
        case PLACE_ORDER_REQUEST:
        case ADD_TO_WISHLIST_REQUEST:
        case FETCH_WISHLIST_PRODUCT_REQUEST:
            return {
                ...state,
                isLoading: true,
                success: "",
                failure: "",
            };

        // ---- LOGIN ----
        case LOGIN_USER_SUCCESS:
            return {
                ...state,
                isLoading: false,
                user: action.payload,
                success: "Login Successfull",
                authChecked: true,          // 👈 terminal
            };

        // ---- GET USER (rehydration after refresh) ----
        case GET_USER_SUCCESS:
            return {
                ...state,
                isLoading: false,
                user: action.payload || null, // 👈 null, not {} — empty object is truthy
                authChecked: true,            // 👈 terminal
            };

        // ---- LOGOUT ----
        case LOGOUT_USER_SUCCESS:
            return {
                ...state,
                isLoading: false,
                user: null,
                success: "Logout Successfull",
                authChecked: true,          // 👈 stays true so UI doesn't re-gate
            };

        // ---- Other successes (no effect on authChecked) ----
        case REGISTER_USER_SUCCESS:
            return {
                ...state,
                isLoading: false,
                // Don't set user here — register returns { userId, email, otpExpiration },
                // not a full user. Setting user would make PrivateRoute think the user
                // is logged in before OTP verification.
                success: "user register successfully",
            };

        case OTP_VERIFICATION_SUCCESS:
            return { ...state, isLoading: false, success: "OTP Verified Successfully" };

        case SEND_OTP_SUCCESS:
            return { ...state, isLoading: false, success: "OTP Sent Successfully" };

        case VERIFY_OTP_SUCCESS:
            return { ...state, isLoading: false, success: "OTP Verified Successfully" };

        case UPDATE_PASSWORD_SUCCESS:
            return { ...state, isLoading: false, success: "Password Changed Successfully" };

        case ADD_ADDRESS_SUCCESS:
        case GET_ADDRESS_SUCCESS:
            return {
                ...state,
                isLoading: false,
                user: { ...state.user, address: action.payload },
            };

        case PLACE_ORDER_SUCCESS:
            return {
                ...state,
                isLoading: false,
                user: {
                    ...state.user,
                    orders: [...(state.user?.orders || []), action.payload],
                },
            };

        case ADD_TO_WISHLIST_SUCCESS:
        case FETCH_WISHLIST_PRODUCT_SUCCESS:
            return {
                ...state,
                isLoading: false,
                user: { ...state.user, wishlist: action.payload },
            };

        // ---- FAILURE group ----
        case REGISTER_USER_FAILURE:
        case ADD_TO_WISHLIST_FAILURE:
        case OTP_VERIFICATION_FAILURE:
        case SEND_OTP_FAILURE:
        case VERIFY_OTP_FAILURE:
        case UPDATE_PASSWORD_FAILURE:
        case LOGOUT_USER_FAILURE:
        case ADD_ADDRESS_FAILURE:
        case GET_ADDRESS_FAILURE:
        case PLACE_ORDER_FAILURE:
            return {
                ...state,
                isLoading: false,
                error: action.payload,
                failure: action.payload,
            };

        // 👇 The two auth failures MUST flip authChecked — otherwise a failed
        //    rehydration leaves the app stuck on the Loading gate.
        case LOGIN_USER_FAILURE:
            return {
                ...state,
                isLoading: false,
                user: null,
                error: action.payload,
                failure: action.payload,
                authChecked: true,
            };

        case GET_USER_FAILURE:
            return {
                ...state,
                isLoading: false,
                user: null,
                error: action.payload,
                failure: action.payload,
                authChecked: true,
            };

        // ---- "check-auth returned false for both user and admin" ----
        // Fired by App.js when neither cookie is valid. Without this, the app
        // would spin forever on refresh when the user is genuinely logged out.
        case "AUTH_CHECK_DONE":
            return {
                ...state,
                authChecked: true,
            };

        case RESET_USER_FLAGS:
            return {
                ...state,
                success: "",
                failure: "",
                isLoading: false,
            };

        default:
            return state;
    }
};