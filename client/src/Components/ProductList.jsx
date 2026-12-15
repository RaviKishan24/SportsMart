// Components/ProductList.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchProductAction } from '../redux/actions/product';
import { fetchwishlistproductAction } from '../redux/actions/cart';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ category: categoryProp }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { category: categoryParam } = useParams();
  const category = categoryProp || categoryParam;

  const user = useSelector((state) => state.userGS?.user);
  const data = useSelector((store) => store.productGS.data) || [];
  const isLoading = useSelector((store) => store.productGS.loading);
  const error = useSelector((store) => store.productGS.error);

  useEffect(() => {
    dispatch(fetchProductAction());
    if (user?._id) dispatch(fetchwishlistproductAction());
  }, [dispatch, user?._id]);

  const products = data.filter(
    (product) => product.category?.toLowerCase() === category?.toLowerCase()
  );

  if (isLoading) return <p className="pl-state">Loading products…</p>;
  if (error) return <p className="pl-state">Something went wrong: {error}</p>;

  return (
    <div className="pl-page">
      {products.length === 0 ? (
        <p className="pl-state">No products found in “{category}”.</p>
      ) : (
        <div className="pl-grid">
          {products.map((item) => (
            <ProductCard
              key={item._id}
              product={item}
              showWishlist
              onCardClick={() => navigate(`/product/${item._id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;