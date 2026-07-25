// import React, { useEffect, useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import { useNavigate } from "react-router-dom"; // 👈 ye import add karo
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import "../../assets/styles/ProductSlider.css";

// export default function ProductSlider() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate(); // 👈 ab useNavigate available hai

//   useEffect(() => {
//     fetch("http://localhost:5000/product/getProducts")
//       .then((res) => res.json())
//       .then((data) => {
//         setProducts(data.data || []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("❌ API Error:", err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <div className="loader">⏳ Loading products...</div>;
//   if (products.length === 0) return <div className="no-products">❌ No Products Found</div>;

//   const handleClick = (id) => {
//     navigate(`/pdetail/${id}`); // 👈 navigate on card click
//   };

//   return (
//     <div className="product-slider">
//       <h2 className="slider-title">Fresh Products</h2>

//       <Swiper
//         modules={[Navigation, Pagination, Autoplay]}
//         spaceBetween={2}
//         slidesPerView={5}
//         navigation
//         pagination={{ clickable: true }}
//         autoplay={{ delay: 3000 }}
//         loop={products.length >= 5}
//       >
//         {products.map((product) => (
//           <SwiperSlide key={product._id}>
//             <div className="p-card" onClick={() => handleClick(product._id)}>
//               <img
//                 src={`http://localhost:5000/upload/${product.image}`}
//                 alt={product.pname}
//               />
//               <h3>{product.pname}</h3>
//               <p className="price">₹{product.price}/kg</p>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// }
