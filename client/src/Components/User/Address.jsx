import React, { useEffect, useState } from "react";
import "./Address.css";
import { addAddressAction, getAddressAction } from "../../redux/actions/user";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const INITIAL_FORM = {
  name: "",
  email: "",
  mobile: "",
  house: "",
  landmark: "",
  pincode: "",
};

function Address() {
  const dispatch = useDispatch();
  const isLoading = useSelector((s) => s.userGS.isLoading);
  const failure = useSelector((s) => s.userGS.failure);
  const user = useSelector((s) => s.userGS.user);
  const addresses = user?.address || [];

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);

  useEffect(() => {
    dispatch(getAddressAction());
  }, [dispatch]);

  useEffect(() => {
    if (failure) {
      toast.error(failure);
    }
  }, [failure]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addAddressAction(formData));
    setFormData(INITIAL_FORM);
    setShowForm(false);
  };

  const handleCancel = () => {
    setFormData(INITIAL_FORM);
    setShowForm(false);
  };

  return (
    <div className="addr-page">
      <header className="addr-header">
        <h2 className="addr-title">Saved Addresses</h2>
        <p className="addr-subtitle">
          Manage where your SportsMart orders are delivered.
        </p>
      </header>

      {addresses.length === 0 ? (
        <div className="addr-empty">
          <div className="addr-empty-icon">
            <i className="fa-solid fa-map-marker-alt" aria-hidden="true" />
          </div>
          <h3>No addresses yet</h3>
          <p>Add an address to receive your orders.</p>
          <button
            type="button"
            className="btn"
            onClick={() => setShowForm(true)}
          >
            Add Address
            <i className="fa-solid fa-plus" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <>
          <div className="addr-list">
            {addresses.map((addr, index) => (
              <div className="addr-card" key={addr._id || index}>
                {index === 0 && <span className="addr-badge">Default</span>}
                <h4 className="addr-name">{addr.name}</h4>
                <p className="addr-line">{addr.house}</p>
                {addr.landmark && <p className="addr-line">{addr.landmark}</p>}
                <p className="addr-line">
                  {addr.email} · PIN {addr.pincode}
                </p>
                <p className="addr-line">{addr.mobile}</p>
              </div>
            ))}
          </div>

          <div className="addr-actions">
            <button
              type="button"
              className="btn"
              onClick={() => setShowForm(true)}
            >
              <i className="fa-solid fa-plus" aria-hidden="true" />
              Add New Address
            </button>
          </div>
        </>
      )}

      {showForm && (
        <div
          className="addr-overlay"
          onClick={handleCancel}
          role="dialog"
          aria-modal="true"
          aria-labelledby="addr-form-title"
        >
          <div
            className="addr-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="addr-modal-header">
              <h3 id="addr-form-title">Add New Address</h3>
              <button
                type="button"
                className="addr-close"
                onClick={handleCancel}
                aria-label="Close"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </header>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="addr-row">
                <div className="auth-field">
                  <label htmlFor="addr-name" className="auth-label">Full name</label>
                  <div className="auth-input-wrap">
                    <i className="fa-solid fa-user auth-input-icon" aria-hidden="true" />
                    <input
                      id="addr-name"
                      type="text"
                      name="name"
                      className="auth-input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="addr-mobile" className="auth-label">Mobile</label>
                  <div className="auth-input-wrap">
                    <i className="fa-solid fa-phone auth-input-icon" aria-hidden="true" />
                    <input
                      id="addr-mobile"
                      type="tel"
                      name="mobile"
                      className="auth-input"
                      placeholder="10-digit mobile"
                      value={formData.mobile}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                        })
                      }
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="addr-email" className="auth-label">Email</label>
                <div className="auth-input-wrap">
                  <i className="fa-solid fa-envelope auth-input-icon" aria-hidden="true" />
                  <input
                    id="addr-email"
                    type="email"
                    name="email"
                    className="auth-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="addr-house" className="auth-label">
                  House / Flat & Street
                </label>
                <div className="auth-input-wrap">
                  <i className="fa-solid fa-house auth-input-icon" aria-hidden="true" />
                  <input
                    id="addr-house"
                    type="text"
                    name="house"
                    className="auth-input"
                    placeholder="House no, building, street"
                    value={formData.house}
                    onChange={handleChange}
                    autoComplete="street-address"
                    required
                  />
                </div>
              </div>

              <div className="addr-row">
                <div className="auth-field">
                  <label htmlFor="addr-landmark" className="auth-label">
                    Landmark <span className="addr-optional">(optional)</span>
                  </label>
                  <div className="auth-input-wrap">
                    <i className="fa-solid fa-map-pin auth-input-icon" aria-hidden="true" />
                    <input
                      id="addr-landmark"
                      type="text"
                      name="landmark"
                      className="auth-input"
                      placeholder="Near a landmark"
                      value={formData.landmark}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="addr-pincode" className="auth-label">Pincode</label>
                  <div className="auth-input-wrap">
                    <i className="fa-solid fa-location-dot auth-input-icon" aria-hidden="true" />
                    <input
                      id="addr-pincode"
                      type="text"
                      name="pincode"
                      className="auth-input"
                      placeholder="6-digit pincode"
                      value={formData.pincode}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          pincode: e.target.value.replace(/\D/g, "").slice(0, 6),
                        })
                      }
                      inputMode="numeric"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      autoComplete="postal-code"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="addr-modal-actions">
                <button
                  type="button"
                  className="btn addr-cancel"
                  onClick={handleCancel}
                  disabled={isLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn"
                  disabled={isLoading}
                >
                  {isLoading ? "Saving…" : "Save Address"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Address;