import React, { useEffect } from 'react';
import './ProductDetails.css';
import './Topselling.css';

import { useDispatch, useSelector } from 'react-redux';

import { useNavigate, useParams } from 'react-router-dom';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination } from 'swiper/modules';

import {
    addtocartAction,
    togglewishlistAction,
} from '../redux/actions/cart';

import { fetchSingleProductAction } from '../redux/actions/singleProduct';

import { fetchProductAction } from '../redux/actions/product';

function ProductDetails() {

    const { productid } = useParams();

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const user = useSelector((state) => state.userGS.user) || {};

    const wishlist = user.wishlist || [];

    const {
        loading,
        product,
        error
    } = useSelector((state) => state.singleProductGS);

    const allProducts =
        useSelector((state) => state.productGS.data) || [];

    useEffect(() => {

        dispatch(fetchSingleProductAction(productid));

        if (allProducts.length === 0) {
            dispatch(fetchProductAction());
        }

    }, [dispatch, productid]);

    const isInWishlist = (productId) => {
        return wishlist.some(
            (item) => item.productId === productId
        );
    };

    const toggleWishlist = (productId) => {
        dispatch(togglewishlistAction(productId));
    };

    const addtoCart = (productId) => {
        dispatch(addtocartAction(productId));
    };

    // RANDOM PRODUCTS

    const randomProducts = allProducts
        .filter((item) => item._id !== productid)
        .sort(() => 0.5 - Math.random())
        .slice(0, 5);

    if (loading) {
        return <h1 className='loading'>Loading...</h1>;
    }

    if (error) {
        return <h1>{error}</h1>;
    }

    return (

        <div className="product-page">

            {/* PRODUCT SECTION */}

            <div className="product-details">

                <div className="left">

                    <img
                        src={product?.thumbnail}
                        alt={product?.title}
                        className='product-main-image'
                    />

                </div>

                <div className="right">

                    {/* <p className='category'>
                        {product?.category}
                    </p> */}

                    <h1>{product?.title}</h1>

                    <div className='rating'>
                        ⭐⭐⭐⭐⭐
                        <span>(4.8 Reviews)</span>
                    </div>

                    <div className='price-section'>

                        <h2>
                            ₹ {product?.price - product?.discount}
                        </h2>

                        <span className='old-price'>
                            ₹ {product?.price}
                        </span>

                    </div>

                    <p className='description'>
                        {product?.description}
                    </p>

                    <div className='stock'>
                        In Stock
                    </div>

                    <div className='button-section'>

                        <button
                            className='add-cart-main-btn'
                            onClick={() => addtoCart(product?._id)}
                        >
                            <i className="fa-solid fa-cart-shopping"></i>
                            Add To Cart
                        </button>

                        <button
                            className='wishlist-main-btn'
                            onClick={() =>
                                toggleWishlist(product?._id)
                            }
                        >
                            <i
                                className={`fa-heart ${
                                    isInWishlist(product?._id)
                                        ? 'fa-solid'
                                        : 'fa-regular'
                                }`}
                            ></i>
                        </button>

                    </div>

                </div>

            </div>

            {/* RELATED PRODUCTS */}

            <div className="related-products-section">

                <h2 className='related-heading'>
                    You May Also Like
                </h2>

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

                    {randomProducts.map((product) => {

                        const inwishlist =
                            isInWishlist(product._id);

                        return (

                            <SwiperSlide key={product._id}>

                                <div className="card">

                                    <i
                                        className={`whishlisticon fa-heart ${
                                            inwishlist
                                                ? 'fa-solid'
                                                : 'fa-regular'
                                        }`}
                                        onClick={() =>
                                            toggleWishlist(product._id)
                                        }
                                        style={{
                                            color: inwishlist
                                                ? 'red'
                                                : '#ccc'
                                        }}
                                    ></i>

                                    <img
                                        src={product.thumbnail}
                                        className="card-img-top"
                                        alt={product.title}
                                        onClick={() =>
                                            navigate(
                                                `/product/${product._id}`
                                            )
                                        }
                                    />

                                    <div className="card-body">

                                        <p
                                            className="title"
                                            onClick={() =>
                                                navigate(
                                                    `/product/${product._id}`
                                                )
                                            }
                                        >
                                            {product.title}
                                        </p>

                                        <div className="prices">

                                            <span className="dis">
                                                ₹ {product.price}
                                            </span>

                                            <span>
                                                ₹
                                                {product.price -
                                                    product.discount}
                                            </span>

                                        </div>

                                        <div
                                            onClick={() =>
                                                addtoCart(product._id)
                                            }
                                            className="card-button"
                                        >

                                            <span className="cart-button-icon">
                                                <i className="fa-solid fa-cart-shopping"></i>
                                            </span>

                                            <p className="mb-1">
                                                Add to cart
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </SwiperSlide>

                        );

                    })}

                </Swiper>

            </div>

        </div>

    );
}

export default ProductDetails;