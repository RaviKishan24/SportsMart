// Topselling.jsx
import React, { useEffect } from 'react';
import './Topselling.css';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  fetchcartproductAction,
  fetchwishlistproductAction,
} from '../redux/actions/cart';
import { fetchProductAction } from '../redux/actions/product';
import ProductCard from './ProductCard';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';

function Topselling() {
  const user = useSelector((state) => state.userGS.user);
  const data = useSelector((store) => store.productGS.data) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const TopsellingProducts = data.filter(
    (product) => product.category === 'topselling'
  );

  useEffect(() => {
    dispatch(fetchProductAction());
    if (user?._id) {
      dispatch(fetchwishlistproductAction());
      dispatch(fetchcartproductAction());
    }
  }, [dispatch, user?._id]);

  return (
    <div className="main">
      <h4 className="head mx-5">New Arrivals</h4>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          1200: { slidesPerView: 5 },
          992: { slidesPerView: 4 },
          768: { slidesPerView: 3 },
          0: { slidesPerView: 2 },
        }}
      >
        {TopsellingProducts.map((product) => (
          <SwiperSlide key={product._id}>
            <ProductCard
              product={product}
              showWishlist
              onCardClick={() => navigate(`/product/${product._id}`)}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Topselling;