import { FETCH_PRODUCT_REQUEST,
   FETCH_PRODUCT_SUCCESS, 
   FETCH_PRODUCT_FAILURE, 
   SEARCH_PRODUCT_REQUEST,
    SEARCH_PRODUCT_SUCCESS, 
    SEARCH_PRODUCT_FAILURE,
    FETCH_SINGLE_PRODUCT_FAILURE,
    FETCH_SINGLE_PRODUCT_REQUEST,
    FETCH_SINGLE_PRODUCT_SUCCESS
  } from "../constants/product"

import api from "../../config/axiosConfig"
export const fetchProductAction = () => async (dispatch) => {
    dispatch({ type: FETCH_PRODUCT_REQUEST });
    try {
          const response = await api.get('/Product/fetch-allproduct')

        if (response.data.success) {
            dispatch({ type: FETCH_PRODUCT_SUCCESS, payload: response.data.data })
        }
        else { dispatch({ type: FETCH_PRODUCT_FAILURE, payload: response.data.message }) }
    } catch (error) {
        dispatch({ type: FETCH_PRODUCT_FAILURE, payload: error.message })
    }

};

  
  export const searchProductAction = (keyword) => async (dispatch) => {
    dispatch({ type: SEARCH_PRODUCT_REQUEST});
    try {
       const response = await api.get('/Product/search', { params: { keyword } });
  
      if (response.data.success) {
        dispatch({ type: SEARCH_PRODUCT_SUCCESS, payload: response.data.data });
      } else {
        dispatch({ type: SEARCH_PRODUCT_FAILURE, payload: response.data.message });
      }
    } catch (error) {
      dispatch({ type: SEARCH_PRODUCT_FAILURE, payload: error.message });
    }
  }

  export const fetchSingleProductAction = (productid) => async (dispatch) => {
  dispatch({ type: FETCH_SINGLE_PRODUCT_REQUEST })
  try {
    const response = await api.get(`/Product/${productid}`)
    if (response.data.success) {
      dispatch({ type: FETCH_SINGLE_PRODUCT_SUCCESS, payload: response.data.data })
    } else {
      dispatch({ type: FETCH_SINGLE_PRODUCT_FAILURE, payload: response.data.message })
    }
  } catch (error) {
    dispatch({
      type: FETCH_SINGLE_PRODUCT_FAILURE,
      payload: error.response?.data?.message || error.message,
    })
  }
}

