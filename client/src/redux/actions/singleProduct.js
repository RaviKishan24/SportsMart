import axios from "axios";

import {
  FETCH_SINGLE_PRODUCT_REQUEST,
  FETCH_SINGLE_PRODUCT_SUCCESS,
  FETCH_SINGLE_PRODUCT_FAILURE
} from "../constants/product";

axios.defaults.withCredentials = true;

export const fetchSingleProductAction =
  (productid) => async (dispatch) => {

    dispatch({
      type: FETCH_SINGLE_PRODUCT_REQUEST
    });

    try {

      const response = await axios.get(
        `https://sportsmart-ag6m.onrender.com/Product/${productid}`
      );

      if (response.data.success) {

        dispatch({
          type: FETCH_SINGLE_PRODUCT_SUCCESS,
          payload: response.data.data
        });

      } else {

        dispatch({
          type: FETCH_SINGLE_PRODUCT_FAILURE,
          payload: response.data.message
        });

      }

    } catch (error) {

      dispatch({
        type: FETCH_SINGLE_PRODUCT_FAILURE,
        payload: error.message
      });

    }

};