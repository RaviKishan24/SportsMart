import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchwishlistproductAction,
  togglewishlistAction,
  addtocartAction,
} from "../../redux/actions/cart";
import { toast } from "sonner";
import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import "./Wishlist.css";

function Wishlist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.userGS.user);
  const wishlistProducts = user?.wishlist || [];

  useEffect(() => {
    if (user?._id) {
      dispatch(fetchwishlistproductAction());
    }
  }, [dispatch, user?._id]);

  const handleRemove = (productId) => {
    dispatch(togglewishlistAction(productId));
  };

  const handleAddToCart = (productId) => {
    dispatch(addtocartAction(productId));
    toast.success("Added to cart");
  };

  const handleBuyNow = (productId) => {
    dispatch(addtocartAction(productId));
    navigate("/cart");
  };

  // ---------- Empty state ----------
  if (wishlistProducts.length === 0) {
    return (
      <div className="wl-empty">
        <div className="wl-empty-icon">
          <Heart size={32} />
        </div>
        <h3>Your wishlist is empty</h3>
        <p>Save products you love and come back to them anytime.</p>
        <button type="button" className="btn" onClick={() => navigate("/")}>
          Browse products
          <ArrowRight size={14} />
        </button>
      </div>
    );
  }

  return (
    <div className="wl-page">
      <header className="wl-header">
        <span className="wl-kicker">Account</span>
        <h2 className="wl-title">
          <Heart size={20} />
          Your Wishlist
        </h2>
        <p className="wl-subtitle">
          {wishlistProducts.length}{" "}
          {wishlistProducts.length === 1 ? "item" : "items"} saved
        </p>
      </header>

      <div className="wl-grid">
        {wishlistProducts.map((item) => {
          const productId = item.productId || item._id;
          const finalPrice = item.price - (item.discount || 0);

          return (
            <article
              className="wl-card"
              key={productId}
            >
              <button
                type="button"
                className="wl-remove"
                onClick={() => handleRemove(productId)}
                aria-label="Remove from wishlist"
              >
                <Trash2 size={16} />
              </button>

              <img
                className="wl-img"
                src={item.thumbnail}
                alt={item.title}
                loading="lazy"
              />

              <div className="wl-body">
                <h3 className="wl-product-title">{item.title}</h3>

                <div className="wl-prices">
                  <span className="wl-price-final">₹{finalPrice}</span>
                  {item.discount > 0 && (
                    <span className="wl-price-old">₹{item.price}</span>
                  )}
                </div>

                <div className="wl-actions">
                  <button
                    type="button"
                    className="wl-btn wl-btn--secondary"
                    onClick={() => handleAddToCart(productId)}
                  >
                    <ShoppingCart size={14} />
                    <span>Add</span>
                  </button>
                  <button
                    type="button"
                    className="wl-btn wl-btn--primary"
                    onClick={() => handleBuyNow(productId)}
                  >
                    <span>Buy now</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default Wishlist;