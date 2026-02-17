// // // // import React, { useEffect } from "react";
// // // // import { Container, Row, Col } from "react-bootstrap";
// // // // import { useNavigate } from "react-router-dom";
// // // // import { API_ENDPOINTS, apiCall } from "../../config/api";

// // // // const CategoryMegaMenu = ({ setVisible }) => {
// // // //   const navigate = useNavigate();
// // // //   const [categories, setCategories] = React.useState([]);

// // // //   console.log("categories Style Header", categories);

// // // //   // const categories = [
// // // //   //   { name: "Ideas", icon: "🧠", color: "#6366f1" },
// // // //   //   { name: "History", icon: "🌍", color: "#8b5cf6" },
// // // //   //   { name: "Science", icon: "🔬", color: "#3b82f6" },
// // // //   //   { name: "Space", icon: "🚀", color: "#0f172a" },
// // // //   //   { name: "Health", icon: "🩺", color: "#ec4899" },
// // // //   //   { name: "Technology", icon: "🤖", color: "#10b981" },
// // // //   //   { name: "Money", icon: "💰", color: "#f59e0b" },
// // // //   //   { name: "Society", icon: "👥", color: "#64748b" },
// // // //   //   { name: "Government", icon: "🏛️", color: "#ef4444" },
// // // //   //   { name: "Earth", icon: "🌱", color: "#22c55e" },
// // // //   //   { name: "The Future", icon: "🔭", color: "#8b5cf6" },
// // // //   //   { name: "How We Know", icon: "🧐", color: "#6366f1" },
// // // //   // ];

// // // //   const getAllCategories = async () => {
// // // //     try {
// // // //       const res = await apiCall(API_ENDPOINTS.CATEGORY.GET_ALL);

// // // //       // If the response is { status: true, categories: [...] }
// // // //       const dataArray =
// // // //         res?.categories || res?.data || (Array.isArray(res) ? res : []);

// // // //       const activeCategories = dataArray.filter(
// // // //         (cat) => cat.status === "active",
// // // //       );
// // // //       console.log("Ritu raj is the boy ", activeCategories);

// // // //       setCategories(activeCategories);
// // // //     } catch (error) {
// // // //       console.error("Error fetching categories", error);
// // // //     }
// // // //   };

// // // //   useEffect(() => {
// // // //     getAllCategories();
// // // //   }, []);

// // // //   const handleCategoryClick = (name, _id) => {
// // // //     setVisible(false);
// // // //     navigate(`/articles/${_id.toLowerCase().replace(/\s+/g, "-")}`);
// // // //   };

// // // //   return (
// // // //     <>
// // // //       <div
// // // //         className="mega-menu-wrapper shadow-lg"
// // // //         onMouseLeave={() => setVisible(false)}
// // // //       >
// // // //         <Container className="py-5">
// // // //           <div className="d-flex align-items-center mb-4">
// // // //             <h6 className="menu-subtitle">Explore Categories</h6>
// // // //             <div
// // // //               className="flex-grow-1 ms-3"
// // // //               style={{ height: "1px", background: "#eee" }}
// // // //             ></div>
// // // //           </div>

// // // //           {/* <Row className="g-4">
// // // //             {categories.map((cat) => (
// // // //               <Col key={cat.name} xs={6} md={4} lg={3} xl={2}>
// // // //                 <div
// // // //                   className="category-tile"
// // // //                   onClick={() => handleCategoryClick(cat.name)}
// // // //                 >
// // // //                   <div
// // // //                     className="icon-box"
// // // //                     style={{ backgroundColor: `${cat.color}15` }}
// // // //                   >
// // // //                     <span className="emoji-icon">{`https://lawnode.rxchartsquare.com/${cat.icon}`}</span>
// // // //                   </div>
// // // //                   <div className="text-content">
// // // //                     <span className="cat-name">{cat.categoryName}</span>
// // // //                     <span className="view-link" style={{ color: cat.color }}>
// // // //                       View Articles
// // // //                     </span>
// // // //                   </div>
// // // //                 </div>
// // // //               </Col>
// // // //             ))}
// // // //           </Row> */}
// // // //           <Row className="g-4">
// // // //             {categories.map((cat) => (
// // // //               <Col key={cat._id || cat.name} xs={6} md={4} lg={3} xl={2}>
// // // //                 <div
// // // //                   className="category-tile"
// // // //                   onClick={() =>
// // // //                     handleCategoryClick(cat._id || cat.name, cat._id)
// // // //                   }
// // // //                   style={{ cursor: "pointer" }}
// // // //                 >
// // // //                   <div
// // // //                     className="icon-box"
// // // //                     style={{ backgroundColor: `${cat.color}15` }}
// // // //                   >
// // // //                     <img
// // // //                       src={`https://lawnode.rxchartsquare.com/${cat.icon}`}
// // // //                       alt={cat.categoryName}
// // // //                       className="category-icon"
// // // //                     />
// // // //                   </div>

// // // //                   <div className="text-content">
// // // //                     <span className="cat-name">{cat.categoryName}</span>
// // // //                     <span className="view-link" style={{ color: cat.color }}>
// // // //                       View Articles
// // // //                     </span>
// // // //                   </div>
// // // //                 </div>
// // // //               </Col>
// // // //             ))}
// // // //           </Row>
// // // //         </Container>
// // // //       </div>

// // // //       <style>{`
// // // //         .mega-menu-wrapper {
// // // //           position: fixed; /* Changed from absolute to fixed to break out of nav item constraints */
// // // //           top: 70px; /* Adjust this to match your exact Navbar height */
// // // //           left: 0;
// // // //           right: 0;
// // // //           width: 100vw; /* Force full viewport width */
// // // //           background: rgba(255, 255, 255, 0.98);
// // // //           backdrop-filter: blur(15px);
// // // //           border-bottom: 1px solid #eef2f6;
// // // //           z-index: 9999;
// // // //           animation: menuReveal 0.3s ease-out;
// // // //         }

// // // //         .menu-subtitle {
// // // //           font-size: 0.75rem;
// // // //           text-transform: uppercase;
// // // //           font-weight: 700;
// // // //           letter-spacing: 1.5px;
// // // //           color: #94a3b8;
// // // //         }

// // // //         .category-tile {
// // // //           display: flex;
// // // //           align-items: center;
// // // //           padding: 12px;
// // // //           border-radius: 12px;
// // // //           background: transparent;
// // // //           cursor: pointer;
// // // //           transition: all 0.2s ease-in-out;
// // // //           border: 1px solid transparent;
// // // //         }

// // // //         .category-tile:hover {
// // // //           background: #fff;
// // // //           border-color: #f1f5f9;
// // // //           transform: translateY(-3px);
// // // //           box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);
// // // //         }

// // // //         .icon-box {
// // // //           width: 48px;
// // // //           height: 48px;
// // // //           display: flex;
// // // //           align-items: center;
// // // //           justify-content: center;
// // // //           border-radius: 10px;
// // // //           margin-right: 15px;
// // // //           flex-shrink: 0;
// // // //         }

// // // //         .emoji-icon {
// // // //           font-size: 1.5rem;
// // // //         }

// // // //         .text-content {
// // // //           display: flex;
// // // //           flex-direction: column;
// // // //         }

// // // //         .cat-name {
// // // //           font-weight: 600;
// // // //           font-size: 0.95rem;
// // // //           color: #1e293b;
// // // //         }

// // // //         .view-link {
// // // //           font-size: 0.7rem;
// // // //           font-weight: 700;
// // // //           text-transform: uppercase;
// // // //           opacity: 0;
// // // //           transform: translateY(5px);
// // // //           transition: all 0.2s ease;
// // // //         }

// // // //         .category-tile:hover .view-link {
// // // //           opacity: 1;
// // // //           transform: translateY(0);
// // // //         }

// // // //         @keyframes menuReveal {
// // // //           from { opacity: 0; transform: translateY(-10px); }
// // // //           to { opacity: 1; transform: translateY(0); }
// // // //         }

// // // //         /* Mobile specific adjustments */
// // // //         @media (max-width: 768px) {
// // // //           .mega-menu-wrapper {
// // // //             position: absolute;
// // // //             top: 100%;
// // // //             height: auto;
// // // //             max-height: 70vh;
// // // //             overflow-y: auto;
// // // //           }
// // // //           .category-tile {
// // // //              padding: 10px;
// // // //           }
// // // //         }
// // // //       `}</style>
// // // //     </>
// // // //   );
// // // // };

// // // // export default CategoryMegaMenu;

// // // import React, { useEffect } from "react";
// // // import { Container, Row, Col } from "react-bootstrap";
// // // import { useNavigate } from "react-router-dom";
// // // // API_BASE_URL ko import karein
// // // import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../../config/api";

// // // const CategoryMegaMenu = ({ setVisible }) => {
// // //   const navigate = useNavigate();
// // //   const [categories, setCategories] = React.useState([]);

// // //   const getAllCategories = async () => {
// // //     try {
// // //       const res = await apiCall(API_ENDPOINTS.CATEGORY.GET_ALL);

// // //       const dataArray =
// // //         res?.categories || res?.data || (Array.isArray(res) ? res : []);

// // //       const activeCategories = dataArray.filter(
// // //         (cat) => cat.status === "active",
// // //       );

// // //       setCategories(activeCategories);
// // //     } catch (error) {
// // //       console.error("Error fetching categories", error);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     getAllCategories();
// // //   }, []);

// // //   const handleCategoryClick = (name, _id) => {
// // //     setVisible(false);
// // //     // URL ko sahi format mein navigate karne ke liye _id ka use karein
// // //     navigate(`/articles/${_id}`);
// // //   };

// // //   return (
// // //     <>
// // //       <div
// // //         className="mega-menu-wrapper shadow-lg"
// // //         onMouseLeave={() => setVisible(false)}>
// // //         <Container className="py-5">
// // //           <div className="d-flex align-items-center mb-4">
// // //             <h6 className="menu-subtitle">Explore Categories</h6>
// // //             <div
// // //               className="flex-grow-1 ms-3"
// // //               style={{ height: "1px", background: "#eee" }}></div>
// // //           </div>

// // //           <Row className="g-4">
// // //             {categories.map((cat) => {
// // //               // Image URL logic: Agar Cloudinary link hai toh direct use karein,
// // //               // warna base URL lagayein
// // //               const iconSrc = cat.icon?.startsWith("http")
// // //                 ? cat.icon
// // //                 : `${API_BASE_URL}${cat.icon}`;

// // //               return (
// // //                 <Col key={cat._id || cat.name} xs={6} md={4} lg={3} xl={2}>
// // //                   <div
// // //                     className="category-tile"
// // //                     onClick={() =>
// // //                       handleCategoryClick(cat.categoryName, cat._id)
// // //                     }
// // //                     style={{ cursor: "pointer" }}>
// // //                     <div
// // //                       className="icon-box"
// // //                       style={{
// // //                         backgroundColor: `${cat.color || "#6366f1"}15`,
// // //                       }}>
// // //                       <img
// // //                         src={iconSrc}
// // //                         alt={cat.categoryName}
// // //                         className="category-icon"
// // //                         onError={(e) => {
// // //                           e.target.src = "https://via.placeholder.com/50";
// // //                         }}
// // //                       />
// // //                     </div>

// // //                     <div className="text-content">
// // //                       <span className="cat-name">{cat.categoryName}</span>
// // //                       <span
// // //                         className="view-link"
// // //                         style={{ color: cat.color || "#6366f1" }}>
// // //                         View Articles
// // //                       </span>
// // //                     </div>
// // //                   </div>
// // //                 </Col>
// // //               );
// // //             })}
// // //           </Row>
// // //         </Container>
// // //       </div>

// // //       <style>{`
// // //         .mega-menu-wrapper {
// // //           position: fixed;
// // //           top: 70px;
// // //           left: 0;
// // //           right: 0;
// // //           width: 100vw;
// // //           background: rgba(255, 255, 255, 0.98);
// // //           backdrop-filter: blur(15px);
// // //           border-bottom: 1px solid #eef2f6;
// // //           z-index: 9999;
// // //           animation: menuReveal 0.3s ease-out;
// // //         }

// // //         .menu-subtitle {
// // //           font-size: 0.75rem;
// // //           text-transform: uppercase;
// // //           font-weight: 700;
// // //           letter-spacing: 1.5px;
// // //           color: #94a3b8;
// // //         }

// // //         .category-tile {
// // //           display: flex;
// // //           align-items: center;
// // //           padding: 12px;
// // //           border-radius: 12px;
// // //           background: transparent;
// // //           cursor: pointer;
// // //           transition: all 0.2s ease-in-out;
// // //           border: 1px solid transparent;
// // //         }

// // //         .category-tile:hover {
// // //           background: #fff;
// // //           border-color: #f1f5f9;
// // //           transform: translateY(-3px);
// // //           box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);
// // //         }

// // //         .icon-box {
// // //           width: 38px;
// // //           height: 38px;
// // //           display: flex;
// // //           align-items: center;
// // //           justify-content: center;
// // //           border-radius: 10px;
// // //           margin-right: 15px;
// // //           flex-shrink: 0;
// // //           overflow: hidden;
// // //         }

// // //         .category-icon {
// // //           width: 50px;
// // //           height: 50px;
// // //           object-fit: contain;
// // //         }

// // //         .text-content {
// // //           display: flex;
// // //           flex-direction: column;
// // //         }

// // //         .cat-name {
// // //           font-weight: 600;
// // //           font-size: 0.95rem;
// // //           color: #1e293b;
// // //         }

// // //         .view-link {
// // //           font-size: 0.7rem;
// // //           font-weight: 700;
// // //           text-transform: uppercase;
// // //           opacity: 0;
// // //           transform: translateY(5px);
// // //           transition: all 0.2s ease;
// // //         }

// // //         .category-tile:hover .view-link {
// // //           opacity: 1;
// // //           transform: translateY(0);
// // //         }

// // //         @keyframes menuReveal {
// // //           from { opacity: 0; transform: translateY(-10px); }
// // //           to { opacity: 1; transform: translateY(0); }
// // //         }

// // //         @media (max-width: 768px) {
// // //           .mega-menu-wrapper {
// // //             position: absolute;
// // //             top: 100%;
// // //             height: auto;
// // //             max-height: 70vh;
// // //             overflow-y: auto;
// // //           }
// // //           .category-tile {
// // //              padding: 10px;
// // //           }
// // //         }
// // //       `}</style>
// // //     </>
// // //   );
// // // };

// // // export default CategoryMegaMenu;

// // import React, { useEffect } from "react";
// // import { Container, Row, Col } from "react-bootstrap";
// // import { useNavigate } from "react-router-dom";
// // import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../../config/api";

// // const CategoryMegaMenu = ({ setVisible, closeNavbar }) => {
// //   const navigate = useNavigate();
// //   const [categories, setCategories] = React.useState([]);

// //   useEffect(() => {
// //     const getAllCategories = async () => {
// //       try {
// //         const res = await apiCall(API_ENDPOINTS.CATEGORY.GET_ALL);
// //         const dataArray =
// //           res?.categories || res?.data || (Array.isArray(res) ? res : []);
// //         setCategories(dataArray.filter((cat) => cat.status === "active"));
// //       } catch (error) {
// //         console.error("Error fetching categories", error);
// //       }
// //     };
// //     getAllCategories();
// //   }, []);

// //   const handleCategoryClick = (id) => {
// //     setVisible(false);
// //     if (closeNavbar) closeNavbar();
// //     navigate(`/articles/${id}`);
// //   };

// //   return (
// //     <div
// //       className="position-absolute start-0 w-100 bg-white shadow-lg border-bottom"
// //       style={{ top: "100%", zIndex: 1050, left: 0 }}
// //       onMouseEnter={() => setVisible(true)}
// //       onMouseLeave={() => setVisible(false)}>
// //       <Container className="py-4 py-lg-5">
// //         <div className="d-flex align-items-center mb-4">
// //           <h6
// //             className="text-uppercase fw-bold text-muted small mb-0"
// //             style={{ letterSpacing: "1px" }}>
// //             Explore Categories
// //           </h6>
// //           <div
// //             className="flex-grow-1 ms-3 bg-light"
// //             style={{ height: "1px" }}></div>
// //         </div>

// //         <Row className="g-3 g-lg-4">
// //           {categories.map((cat) => {
// //             const iconSrc = cat.icon?.startsWith("http")
// //               ? cat.icon
// //               : `${API_BASE_URL}${cat.icon}`;
// //             return (
// //               <Col key={cat._id} xs={6} md={4} lg={3} xl={2}>
// //                 <div
// //                   className="d-flex align-items-center p-2 rounded-3"
// //                   style={{ cursor: "pointer", transition: "0.3s" }}
// //                   onClick={() => handleCategoryClick(cat._id)}
// //                   onMouseOver={(e) =>
// //                     (e.currentTarget.style.backgroundColor = "#f8f9fa")
// //                   }
// //                   onMouseOut={(e) =>
// //                     (e.currentTarget.style.backgroundColor = "transparent")
// //                   }>
// //                   <div
// //                     className="d-flex align-items-center justify-content-center rounded-3 me-3"
// //                     style={{
// //                       width: "40px",
// //                       height: "40px",
// //                       backgroundColor: `${cat.color || "#6366f1"}15`,
// //                       flexShrink: 0,
// //                     }}>
// //                     <img
// //                       src={iconSrc}
// //                       alt=""
// //                       style={{
// //                         width: "24px",
// //                         height: "24px",
// //                         objectFit: "contain",
// //                       }}
// //                       onError={(e) =>
// //                         (e.target.src = "https://via.placeholder.com/24")
// //                       }
// //                     />
// //                   </div>

// //                   <div className="d-flex flex-column overflow-hidden">
// //                     <span className="fw-bold text-dark small text-truncate">
// //                       {cat.categoryName}
// //                     </span>
// //                     <span
// //                       className="fw-bold text-uppercase"
// //                       style={{
// //                         fontSize: "10px",
// //                         color: cat.color || "#d4af37",
// //                       }}>
// //                       View Articles
// //                     </span>
// //                   </div>
// //                 </div>
// //               </Col>
// //             );
// //           })}
// //         </Row>
// //       </Container>
// //     </div>
// //   );
// // };

// // export default CategoryMegaMenu;

// import React, { useEffect } from "react";
// import { Container, Row, Col } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";
// import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../../config/api";

// const CategoryMegaMenu = ({ setVisible, closeNavbar }) => {
//   const navigate = useNavigate();
//   const [categories, setCategories] = React.useState([]);

//   useEffect(() => {
//     const getAllCategories = async () => {
//       try {
//         const res = await apiCall(API_ENDPOINTS.CATEGORY.GET_ALL);
//         const dataArray =
//           res?.categories || res?.data || (Array.isArray(res) ? res : []);
//         setCategories(dataArray.filter((cat) => cat.status === "active"));
//       } catch (error) {
//         console.error("Error fetching categories", error);
//       }
//     };
//     getAllCategories();
//   }, []);

//   const handleCategoryClick = (id) => {
//     setVisible(false);
//     if (closeNavbar) closeNavbar();
//     navigate(`/articles/${id}`);
//   };

//   return (
//     <>
//       <style>{`
//         /* Desktop: Full width and clean padding */
//         .mega-menu-main {
//           background: white;
//           width: 100%;
//         }

//         /* Mobile Scroll Logic */
//         @media (max-width: 991px) {
//           .mega-menu-main {
//             max-height: 400px; /* Mobile par menu ki height fix kar di */
//             overflow-y: auto;  /* Content zyada ho to scroll hoga */
//             overflow-x: hidden;
//             padding: 10px 0;
//           }
//           /* Custom scrollbar for professional look */
//           .mega-menu-main::-webkit-scrollbar {
//             width: 4px;
//           }
//           .mega-menu-main::-webkit-scrollbar-thumb {
//             background: #d4af37;
//             border-radius: 10px;
//           }
//         }
//       `}</style>

//       <div
//         className="mega-menu-main"
//         onMouseEnter={() => window.innerWidth > 991 && setVisible(true)}
//         onMouseLeave={() => window.innerWidth > 991 && setVisible(false)}>
//         <Container className="py-3 py-lg-4">
//           {/* Header Title */}
//           <div className="d-flex align-items-center mb-3">
//             <h6
//               className="text-uppercase fw-bold text-muted small mb-0"
//               style={{ letterSpacing: "1px", fontSize: "12px" }}>
//               Explore Categories
//             </h6>
//             <div
//               className="flex-grow-1 ms-3 bg-light"
//               style={{ height: "1px" }}></div>
//           </div>

//           {/* Grid System: Mobile 2 items, Desktop 6 items */}
//           <Row className="g-2 g-lg-3">
//             {categories.map((cat) => {
//               const iconSrc = cat.icon?.startsWith("http")
//                 ? cat.icon
//                 : `${API_BASE_URL}${cat.icon}`;

//               return (
//                 <Col key={cat._id} xs={6} md={4} lg={3} xl={2}>
//                   <div
//                     className="d-flex align-items-center p-2 rounded-3 border border-transparent"
//                     style={{ cursor: "pointer", transition: "0.2s" }}
//                     onClick={() => handleCategoryClick(cat._id)}
//                     onMouseOver={(e) => {
//                       e.currentTarget.style.backgroundColor = "#f8f9fa";
//                       e.currentTarget.style.borderColor = "#eee";
//                     }}
//                     onMouseOut={(e) => {
//                       e.currentTarget.style.backgroundColor = "transparent";
//                       e.currentTarget.style.borderColor = "transparent";
//                     }}>
//                     {/* Icon Container */}
//                     <div
//                       className="d-flex align-items-center justify-content-center rounded-circle me-2"
//                       style={{
//                         width: "35px",
//                         height: "35px",
//                         backgroundColor: `${cat.color || "#d4af37"}15`,
//                         flexShrink: 0,
//                       }}>
//                       <img
//                         src={iconSrc}
//                         alt=""
//                         style={{
//                           width: "20px",
//                           height: "20px",
//                           objectFit: "contain",
//                         }}
//                         onError={(e) =>
//                           (e.target.src = "https://via.placeholder.com/20")
//                         }
//                       />
//                     </div>

//                     {/* Text Container */}
//                     <div className="d-flex flex-column overflow-hidden">
//                       <span
//                         className="fw-bold text-dark small text-truncate"
//                         style={{ fontSize: "13px" }}>
//                         {cat.categoryName}
//                       </span>
//                       <span
//                         className="fw-bold text-uppercase"
//                         style={{
//                           fontSize: "9px",
//                           color: cat.color || "#d4af37",
//                         }}>
//                         View Articles
//                       </span>
//                     </div>
//                   </div>
//                 </Col>
//               );
//             })}
//           </Row>
//         </Container>
//       </div>
//     </>
//   );
// };

// export default CategoryMegaMenu;

import React, { useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../../config/api";

const CategoryMegaMenu = ({ setVisible, closeNavbar }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = React.useState([]);

  useEffect(() => {
    const getAllCategories = async () => {
      try {
        const res = await apiCall(API_ENDPOINTS.CATEGORY.GET_ALL);
        const dataArray =
          res?.categories || res?.data || (Array.isArray(res) ? res : []);
        setCategories(dataArray.filter((cat) => cat.status === "active"));
      } catch (error) {
        console.error("Error fetching categories", error);
      }
    };
    getAllCategories();
  }, []);

  const handleCategoryClick = (id) => {
    setVisible(false);
    if (closeNavbar) closeNavbar();
    navigate(`/articles/${id}`);
  };

  return (
    <>
      <style>{`
        .mega-menu-main {
          background: white;
          width: 100%;
        }

        @media (max-width: 991px) {
          .mega-menu-main {
            max-height: 450px; 
            overflow-y: auto;  
            overflow-x: hidden;
            padding: 10px 0;
          }
          .mega-menu-main::-webkit-scrollbar {
            width: 4px;
          }
          .mega-menu-main::-webkit-scrollbar-thumb {
            background: #d4af37;
            border-radius: 10px;
          }
        }
      `}</style>

      <div
        className="mega-menu-main"
        onMouseEnter={() => window.innerWidth > 991 && setVisible(true)}
        onMouseLeave={() => window.innerWidth > 991 && setVisible(false)}>
        <Container className="py-3 py-lg-4">
          <div className="d-flex align-items-center mb-3">
            <h6
              className="text-uppercase fw-bold text-muted small mb-0"
              style={{ letterSpacing: "1px", fontSize: "12px" }}>
              Explore Categories
            </h6>
            <div
              className="flex-grow-1 ms-3 bg-light"
              style={{ height: "1px" }}></div>
          </div>

          <Row className="g-2 g-lg-3">
            {categories.map((cat) => {
              const iconSrc = cat.icon?.startsWith("http")
                ? cat.icon
                : `${API_BASE_URL}${cat.icon}`;

              return (
                <Col key={cat._id} xs={6} md={4} lg={3} xl={2}>
                  <div
                    className="d-flex align-items-center p-2 rounded-3 border border-transparent"
                    style={{ cursor: "pointer", transition: "0.2s" }}
                    onClick={() => handleCategoryClick(cat._id)}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.borderColor = "#eee";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.borderColor = "transparent";
                    }}>
                    {/* Increased Icon Container Size */}
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3 me-2"
                      style={{
                        width: "45px",
                        height: "45px",
                        backgroundColor: `${cat.color}15`,
                        flexShrink: 0,
                      }}>
                      <img
                        src={iconSrc}
                        alt=""
                        style={{
                          width: "38px",
                          height: "38px",
                          objectFit: "contain",
                        }}
                        onError={(e) =>
                          (e.target.src = "https://via.placeholder.com/28")
                        }
                      />
                    </div>

                    <div className="d-flex flex-column overflow-hidden">
                      <span
                        className="fw-bold text-dark small text-truncate"
                        style={{ fontSize: "13px" }}>
                        {cat.categoryName}
                      </span>
                      <span
                        className="fw-bold text-uppercase"
                        style={{
                          fontSize: "9px",
                          color: cat.color || "#d4af37",
                        }}>
                        View Articles
                      </span>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default CategoryMegaMenu;