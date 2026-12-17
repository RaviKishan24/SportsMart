import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { addtocartAction, togglewishlistAction } from "../redux/actions/cart";
import "./ProductCard.css";

function ProductCard({ product, onCardClick, showWishlist = true }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.userGS?.user);

  const cart = useSelector((state) => state.cartGS?.data) || [];
  const isInCart = cart.some((item) => item.productId === product._id);

  const wishlist = user?.wishlist || [];
  const isInWishlist = wishlist.some((item) => item.productId === product._id);

  const discountAmount = product.discount || 0;
  const finalPrice = product.price - discountAmount;
  const discountPercent =
    product.price > 0 ? Math.round((discountAmount / product.price) * 100) : 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!user?._id) {
      toast.error("Please login to Add to Cart");
      return;
    }
    dispatch(addtocartAction(product._id));
  };

  const handleGoToCart = (e) => {
    e.stopPropagation();
    navigate("/cart");
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    if (!user?._id) {
      toast.error("Please login to use wishlist");
      return;
    }
    dispatch(togglewishlistAction(product._id));
  };

  return (
    <div className="pc-card">
      {discountPercent > 0 && (
        <span className="pc-badge">{discountPercent}% off</span>
      )}

      {showWishlist && (
        <button
          type="button"
          className={`pc-wishlist-icon fa-heart ${
            isInWishlist ? "fa-solid pc-wishlist-icon--active" : "fa-regular"
          }`}
          onClick={handleWishlist}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        />
      )}

      <img
        src={product.thumbnail}
        className="pc-img"
        alt={product.title}
        onClick={onCardClick}
        loading="lazy"
      />

      <div className="pc-body">
        <p className="pc-title" onClick={onCardClick}>
          {product.title}
        </p>

        <div className="pc-prices">
          <span className="pc-price-discounted">
            ₹{finalPrice.toLocaleString("en-IN")}
          </span>
          {discountAmount > 0 && (
            <span className="pc-price-original">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {isInCart ? (
          <button
            type="button"
            className="pc-add-btn pc-go-cart"
            onClick={handleGoToCart}
          >
            <i className="fa-solid fa-cart-shopping" />
            <span>Go to Cart</span>
          </button>
        ) : (
          <button
            type="button"
            className="pc-add-btn"
            onClick={handleAddToCart}
          >
            <i className="fa-solid fa-cart-shopping" />
            <span>Add to cart</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default ProductCard;