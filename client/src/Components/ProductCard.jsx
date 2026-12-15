import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { addtocartAction, togglewishlistAction } from '../redux/actions/cart';
import './ProductCard.css';

function ProductCard({ product, onCardClick, showWishlist = true }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.userGS?.user);
  const wishlist = user?.wishlist || [];
  const isInWishlist = wishlist.some((item) => item.productId === product._id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
     if (!user?._id) {
      toast.error('Please login to Add to Cart');
      return;
    }
    dispatch(addtocartAction(product._id));
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    if (!user?._id) {
      toast.error('Please login to use wishlist');
      return;
    }
    dispatch(togglewishlistAction(product._id));
  };

  return (
    <div className="pc-card">
      {showWishlist && (
        <i
          className={`pc-wishlist-icon fa-heart ${
            isInWishlist ? 'fa-solid' : 'fa-regular'
          }`}
          onClick={handleWishlist}
          style={{ color: isInWishlist ? 'red' : '#ccc' }}
        />
      )}

      <img
        src={product.thumbnail}
        className="pc-img"
        alt={product.title}
        onClick={onCardClick}
      />

      <div className="pc-body">
        <p className="pc-title" onClick={onCardClick}>
          {product.title}
        </p>

        <div className="pc-prices">
          <span className="pc-price-original">₹ {product.price}</span>
          <span className="pc-price-discounted">
            ₹ {product.price - product.discount}
          </span>
        </div>

        <button className="pc-add-btn" onClick={handleAddToCart}>
          <i className="fa-solid fa-cart-shopping" />
          <span>Add to cart</span>
        </button>
      </div>
    </div>
  );
}

export default ProductCard;