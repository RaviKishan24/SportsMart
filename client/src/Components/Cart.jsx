import React, { useEffect } from "react";
import "./Cart.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchcartproductAction,
  increaseQuantityAction,
  decreaseQuantityAction,
  removeproductfromcartAction,
} from "../redux/actions/cart";
import { toast } from "sonner";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartProducts = useSelector((store) => store.cartGS.data || []);
  const user = useSelector((state) => state.userGS.user);

  useEffect(() => {
    if (user) dispatch(fetchcartproductAction());
  }, [dispatch, user]);

  const handleIncreaseQuantity = (productId) =>
    dispatch(increaseQuantityAction(productId));

  const handleDecreaseQuantity = (productId) =>
    dispatch(decreaseQuantityAction(productId));

  const removefromcart = (productId) => {
    try {
      dispatch(removeproductfromcartAction(productId));
    } catch (error) {
      console.error("Error removing product from cart:", error);
    }
  };

  const placeorderButton = () => {
    if (cartProducts.length === 0) {
      toast.error("User has no product in cart");
    } else {
      navigate("/placeOrder");
    }
  };

  const totalOriginalPrice = cartProducts.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );
  const totalDiscountPrice = cartProducts.reduce(
    (sum, p) => sum + p.discount * p.quantity,
    0
  );
  const totalAmount = totalOriginalPrice - totalDiscountPrice;

  if (cartProducts.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-icon" aria-hidden="true">
          <i className="fa-solid fa-cart-shopping" />
        </div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <button
          type="button"
          className="btn"
          onClick={() => navigate("/")}
        >
          Start shopping
          <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <div className="cart-main">
      <div className="cart-list">
        <div className="cart-header">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span className="text-right">Total</span>
        </div>

        {cartProducts.map((item) => {
          const lineTotal = (item.price - item.discount) * item.quantity;
          return (
            <div className="cart-details" key={item._id}>
              <div className="cart-item">
                <div className="product-info">
                  <img
                    className="cart-img"
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                  />
                  <div className="product-text">
                    <h6 className="product-title">{item.title}</h6>
                    <p className="delivery-date">
                      Delivery by 12 Jan 2025, Sun
                    </p>
                  </div>
                </div>

                <div className="price-info">
                  <span className="original-price">₹{item.price}</span>
                  <span className="discounted-price">
                    ₹{item.price - item.discount}
                  </span>
                </div>

                <div className="quantity">
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() => handleDecreaseQuantity(item.productId)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() => handleIncreaseQuantity(item.productId)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <div className="line-total">₹{lineTotal}</div>
              </div>

              <div className="cart-actions">
                <button type="button" className="save-later">
                  Save for later
                </button>
                <button
                  type="button"
                  className="remove"
                  onClick={() => removefromcart(item.productId)}
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <aside className="bill-summary">
        <header className="bill-summary-header">
          <span>Order Summary</span>
          <span className="bill-summary-count">
            {cartProducts.length} {cartProducts.length === 1 ? "item" : "items"}
          </span>
        </header>

        <h5>Price: ₹{totalOriginalPrice}</h5>
        <h5>Discount: −₹{totalDiscountPrice}</h5>
        <h5>Delivery: ₹0</h5>

        <div className="total-row">
          <span>Total</span>
          <span>₹{totalAmount}</span>
        </div>

        <button
          type="button"
          className="btn btn-place-order"
          onClick={placeorderButton}
        >
          Place order
          <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </button>
      </aside>
    </div>
  );
}

export default Cart;