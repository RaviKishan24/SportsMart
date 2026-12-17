import React, { useState } from "react";
import "./PlaceOrder.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { placeOrderAction } from "../../redux/actions/user";
import {
  FaMoneyBillWave,
  FaCreditCard,
  FaUniversity,
  FaMobileAlt,
} from "react-icons/fa";
import { toast } from "sonner";

const PAYMENT_OPTIONS = [
  {
    id: "cod",
    label: "Cash on Delivery",
    desc: "Pay when your order arrives",
    icon: FaMoneyBillWave,
  },
  {
    id: "upi",
    label: "UPI",
    desc: "Google Pay · PhonePe · Paytm",
    icon: FaMobileAlt,
  },
  {
    id: "netbanking",
    label: "Net Banking",
    desc: "All major Indian banks",
    icon: FaUniversity,
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    desc: "Visa · Mastercard · RuPay",
    icon: FaCreditCard,
  },
];

function PlaceOrder() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.userGS.user);
  const cartProducts = useSelector((state) => state.cartGS.data || []);
  const addressData = user?.address || [];

  const [selectedAddress, setSelectedAddress] = useState(
    addressData[0]?._id || ""
  );
  const [selectedPayment, setSelectedPayment] = useState("cod");

  const totalAmount = cartProducts.reduce(
    (sum, p) => sum + (p.price - (p.discount || 0)) * p.quantity,
    0
  );

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      toast.error("Please select a shipping address");
      return;
    }
    if (!selectedPayment) {
      toast.error("Please select a payment method");
      return;
    }
    dispatch(placeOrderAction(navigate));
  };

  return (
    <div className="po-page">
      <header className="po-header">
        <span className="po-kicker">Checkout</span>
        <h1 className="po-title">Place Order</h1>
      </header>

      <div className="po-grid">
        {/* LEFT: address + payment */}
        <div className="po-main">
          <section className="po-section">
            <h2 className="po-section-title">Shipping Address</h2>

            {addressData.length === 0 ? (
              <div className="po-empty">
                <p>No addresses saved yet.</p>
                <button
                  type="button"
                  className="btn"
                  onClick={() => navigate("/Account")}
                >
                  Add Address
                </button>
              </div>
            ) : (
              <div className="po-addresses">
                {addressData.map((addr) => (
                  <label
                    key={addr._id}
                    className={`po-address ${
                      selectedAddress === addr._id ? "is-selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      value={addr._id}
                      checked={selectedAddress === addr._id}
                      onChange={() => setSelectedAddress(addr._id)}
                      className="po-radio-input"
                    />
                    <div className="po-address-body">
                      <p className="po-address-name">
                        {addr.name}
                        <span className="po-address-mobile">
                          · {addr.mobile}
                        </span>
                      </p>
                      <p className="po-address-line">
                        {addr.house}
                        {addr.landmark ? `, ${addr.landmark}` : ""}
                      </p>
                      <p className="po-address-line">
                        {addr.email} · PIN {addr.pincode}
                      </p>
                    </div>
                    <span className="po-check" aria-hidden="true">
                      <i className="fa-solid fa-check" />
                    </span>
                  </label>
                ))}
              </div>
            )}
          </section>

          <section className="po-section">
            <h2 className="po-section-title">Payment Method</h2>
            <div className="po-payments">
              {PAYMENT_OPTIONS.map(({ id, label, desc, icon: Icon }) => (
                <label
                  key={id}
                  className={`po-payment ${
                    selectedPayment === id ? "is-selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={id}
                    checked={selectedPayment === id}
                    onChange={() => setSelectedPayment(id)}
                    className="po-radio-input"
                  />
                  <span className="po-payment-icon-wrap" aria-hidden="true">
                    <Icon className="po-payment-icon" />
                  </span>
                  <span className="po-payment-body">
                    <span className="po-payment-name">{label}</span>
                    <span className="po-payment-desc">{desc}</span>
                  </span>
                  <span className="po-check" aria-hidden="true">
                    <i className="fa-solid fa-check" />
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT: summary */}
        <aside className="po-summary">
          <h3 className="po-summary-title">Order Summary</h3>

          <div className="po-summary-list">
            {cartProducts.map((p) => (
              <div key={p._id} className="po-summary-item">
                <span className="po-summary-name">
                  {p.title} × {p.quantity}
                </span>
                <span className="po-summary-price">
                  ₹{(p.price - (p.discount || 0)) * p.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="po-summary-total">
            <span>Total</span>
            <span>₹{totalAmount}</span>
          </div>

          <div className="po-actions">
            <button
              type="button"
              className="btn po-cancel"
              onClick={() => navigate("/cart")}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn po-confirm"
              onClick={handlePlaceOrder}
            >
              Place Order
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default PlaceOrder;