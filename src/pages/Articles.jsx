// // // import React, { useState, useEffect } from "react";
// // // import { Container, Row, Col, Card, Badge, Image } from "react-bootstrap";
// // // import { Link } from "react-router-dom";
// // // import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../config/api";

// // // const generateSlug = (title) =>
// // //   title
// // //     .toLowerCase()
// // //     .trim()
// // //     .replace(/[^\w\s-]/g, "")
// // //     .replace(/\s+/g, "-")
// // //     .replace(/-+/g, "-");

// // // const getImageUrl = (imagePath) => {
// // //   if (!imagePath) return "https://via.placeholder.com/600x400?text=No+Image";
// // //   if (imagePath.startsWith("http")) return imagePath;
// // //   return `${API_BASE_URL}/${imagePath.replace(/\\/g, "/")}`;
// // // };

// // // const stripHtml = (html) => {
// // //   if (!html) return "";
// // //   return html.replace(/<[^>]*>/g, "").slice(0, 160) + (html.length > 160 ? "..." : "");
// // // };

// // // const Articles = () => {
// // //   const [articles, setArticles] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);

// // //   useEffect(() => {
// // //     const fetchArticles = async () => {
// // //       try {
// // //         setLoading(true);
// // //         const response = await apiCall(API_ENDPOINTS.ARTICLE.GET_ALL);
// // //         const data = Array.isArray(response) ? response : response.articles || response.data || [];
// // //         setArticles(data);
// // //         setError(null);
// // //       } catch (err) {
// // //         console.error("Failed to load articles", err);
// // //         setError(err.message || "Failed to load articles");
// // //         setArticles([]);
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchArticles();
// // //   }, []);

// // //   return (
// // //     <main>
// // //       <Container className="py-4">
// // //         <div className="d-flex justify-content-between align-items-center mb-4">
// // //           <h2>All Articles</h2>
// // //           <div className="text-muted">{articles.length} Articles</div>
// // //         </div>

// // //         {loading ? (
// // //           <div className="text-center py-5">Loading articles...</div>
// // //         ) : error ? (
// // //           <div className="alert alert-danger">Error: {error}</div>
// // //         ) : (
// // //           <Row>
// // //             {articles.map((art) => (
// // //               <Col lg={4} md={6} sm={12} key={art._id} className="mb-4">
// // //                 <Card className="h-100 border-0 shadow-sm overflow-hidden">
// // //                   <div style={{ height: 220, overflow: "hidden" }}>
// // //                     <Card.Img
// // //                       src={getImageUrl(art.featureImage)}
// // //                       alt={art.title}
// // //                       style={{ width: "100%", height: "100%", objectFit: "cover" }}
// // //                     />
// // //                   </div>

// // //                   <Card.Body>
// // //                     <Badge bg="light" text="dark" className="mb-2 border">
// // //                       {art.category?.categoryName || "Uncategorized"}
// // //                     </Badge>

// // //                     <h5 className="mb-2">{art.title}</h5>

// // //                     <p className="text-muted small mb-3">{stripHtml(art.content)}</p>

// // //                     <Link
// // //                       to={`/article/${generateSlug(art.title)}`}
// // //                       state={{
// // //                         title: art.title,
// // //                         image: getImageUrl(art.featureImage),
// // //                         category: art.category?.categoryName,
// // //                         content: art.content,
// // //                         id: art._id,
// // //                       }}
// // //                       className="btn btn-link p-0 text-decoration-none fw-bold text-accent">
// // //                       Read Article →
// // //                     </Link>
// // //                   </Card.Body>
// // //                 </Card>
// // //               </Col>
// // //             ))}
// // //           </Row>
// // //         )}
// // //       </Container>
// // //     </main>
// // //   );
// // // };

// // // export default Articles;

// // // import React from "react";
// // // import { useParams, useNavigate } from "react-router-dom";

// // // import { Container, Row, Col, Card } from "react-bootstrap";

// // // const CATEGORY_DATA = {
// // //   "ideas": { icon: "🧠", title: "Ideas", theme: "#6366f1", subtopics: ["Big Questions", "Philosophy", "Ethics & Values", "Logic & Reasoning", "Consciousness & Mind", "Ideas of the Future"] },
// // //   "history": { icon: "🌍", title: "History", theme: "#8b5cf6", subtopics: ["World History", "Civilizations", "People & Events", "History of Science", "Patterns & Lessons", "Alternate Futures"] },
// // //   "science": { icon: "🔬", title: "Science", theme: "#3b82f6", subtopics: ["Physics", "Chemistry", "Biology", "Earth Science", "Scientific Breakthroughs", "Frontiers of Science"] },
// // //   "space": { icon: "🚀", title: "Space", theme: "#0f172a", subtopics: ["The Universe", "Our Solar System", "Space Exploration", "Life Beyond Earth", "Space Technology", "The Future of Space"] },
// // //   "health": { icon: "🩺", title: "Health", theme: "#ec4899", subtopics: ["Human Body", "Medicine", "Mental Health", "Nutrition & Fitness", "Public Health", "Future of Health"] },
// // //   "technology": { icon: "🤖", title: "Technology", theme: "#10b981", subtopics: ["Computing & AI", "Engineering", "Energy", "Biotechnology", "Digital Life", "Future Technologies"] },
// // //   "money": { icon: "💰", title: "Money", theme: "#f59e0b", subtopics: ["How Money Works", "Markets & Trade", "Work & Productivity", "Economic History", "Inequality & Growth", "Future Economies"] },
// // //   "society": { icon: "👥", title: "Society", theme: "#64748b", subtopics: ["Culture & Identity", "Media & Communication", "Education", "Demographics", "Social Change", "Societies of the Future"] },
// // //   "government": { icon: "🏛️", title: "Government", theme: "#ef4444", subtopics: ["Political Systems", "Law & Rights", "Global Affairs", "Public Policy", "Power & Institutions", "Governance Futures"] },
// // //   "earth": { icon: "🌱", title: "Earth", theme: "#22c55e", subtopics: ["Ecosystems", "Climate", "Natural Resources", "Human Impact", "Conservation", "Planetary Futures"] },
// // //   "the-future": { icon: "🔭", title: "The Future", theme: "#8b5cf6", subtopics: ["Emerging Trends", "Risks & Resilience", "Technology & Society", "Human Futures", "Planetary Futures", "Long-Term Scenarios"] },
// // //   "how-we-know": { icon: "🧐", title: "How We Know", theme: "#6366f1", subtopics: ["Evidence & Proof", "Scientific Method", "Data & Statistics", "Media Literacy", "Bias & Uncertainty", "Learning How to Learn"] }
// // // };

// // // const ArticlePage = () => {
// // //   const { categoryId } = useParams();
// // //   const navigate = useNavigate();

// // //   const activeKey = categoryId?.toLowerCase();
// // //   const data = CATEGORY_DATA[activeKey];

// // //   if (!categoryId) {
// // //     return <h4 className="text-center py-5 fw-light text-muted">Select a Category</h4>;
// // //   }

// // //   if (!data) {
// // //     return (
// // //       <Container className="py-5 text-center ">
// // //         <h2 className="fw-bold">Oops! Category Not Found</h2>
// // //         <p className="text-muted">We couldn't find the category: <strong>{categoryId}</strong></p>
// // //       </Container>
// // //     );
// // //   }

// // //   return (
// // //     <div className="py-5 bg-white" style={{ minHeight: "100vh" }}>
// // //       <Container>
// // //         {/* Header Section - Significantly Reduced Sizes */}
// // //         <div className="text-left mb-5 ">
// // //           {/* <div className="mini-icon-wrap shadow-sm mb-3">
// // //             {data.icon}
// // //           </div> */}
// // //           <h2 className="fw-bold mb-2 h3">{data.title} Topics</h2>
// // //           <p className="text-muted small text-uppercase tracking-widest">Selected Curations</p>
// // //           <div  className="text-center mb-5" style={{ width: "30px", height: "3px", backgroundColor: "#d4af37", borderRadius: "10px", }}></div>
// // //         </div>

// // //    <Row className="g-3">
// // //   {data.subtopics.map((topic, index) => {
// // //     const slug = topic.toLowerCase().replace(/\s+/g, "-");

// // //     return (
// // //       <Col key={index} lg={4} md={6}>
// // //         <Card
// // //           className="h-100 border-0 shadow-sm subtopic-card"
// // //           onClick={() => navigate(`/category/${activeKey}/${slug}`)}
// // //         >
// // //           <Card.Body className="p-3 d-flex align-items-center">
// // //             <div
// // //               className="sub-icon me-3"
// // //               style={{ backgroundColor: `${data.theme || '#d4af37'}15` }}
// // //             >
// // //               {data.icon}
// // //             </div>
// // //             <div className="overflow-hidden">
// // //               <h6 className="fw-bold mb-0 text-truncate text-dark">
// // //                 {topic}
// // //               </h6>
// // //               <small className="text-muted opacity-75" style={{ fontSize: '0.75rem' }}>
// // //                 Explore Deeply
// // //               </small>
// // //             </div>
// // //           </Card.Body>
// // //         </Card>
// // //       </Col>
// // //     );
// // //   })}
// // // </Row>

// // //       </Container>

// // //       <style>{`
// // //         .mini-icon-wrap {
// // //           display: inline-flex;
// // //           align-items: center;
// // //           justify-content: center;
// // //           width: 50px;
// // //           height: 50px;
// // //           background: #fff;
// // //           border-radius: 12px;
// // //           font-size: 1.5rem;
// // //           border: 1px solid #f1f5f9;
// // //         }

// // //         .tracking-widest {
// // //           letter-spacing: 2px;
// // //           font-size: 0.7rem;
// // //           font-weight: 700;
// // //         }

// // //         .sub-icon {
// // //           width: 36px;
// // //           height: 36px;
// // //           display: flex;
// // //           align-items: center;
// // //           justify-content: center;
// // //           border-radius: 8px;
// // //           font-size: 1rem;
// // //           flex-shrink: 0;
// // //         }

// // //         .subtopic-card {
// // //           transition: all 0.25s ease;
// // //           cursor: pointer;
// // //           border-radius: 12px;
// // //           background: #fff;
// // //           border: 1px solid #f8fafc !important;
// // //         }

// // //         .subtopic-card:hover {
// // //           transform: translateY(-3px);
// // //           box-shadow: 0 10px 20px rgba(0,0,0,0.06) !important;
// // //           border-left: 4px solid #d4af37 !important;
// // //           background: #fafafa;
// // //         }

// // //         h6 {
// // //           font-size: 0.9rem;
// // //           letter-spacing: -0.2px;
// // //         }

// // //         @media (max-width: 768px) {
// // //           .h3 { font-size: 1.4rem; }
// // //         }
// // //       `}</style>
// // //     </div>
// // //   );
// // // };

// // // export default ArticlePage;

// // import React, { useEffect, useState } from "react";
// // import { useParams, useNavigate } from "react-router-dom";
// // import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
// // import { API_ENDPOINTS, apiCall } from "../config/api";

// // const BASE_URL = "https://lawnode.rxchartsquare.com";

// // const ArticlePage = () => {
// //   const { categoryId } = useParams();
// //   console.log("CatId", categoryId);

// //   // const categoryId = "698c4979e1ee49d7a9a6a185";
// //   const navigate = useNavigate();

// //   const [subCategories, setSubCategories] = useState([]);
// //   const [categoryInfo, setCategoryInfo] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   console.log("categoryInfo", subCategories);

// //   // -----------------------------
// //   // Fetch Subcategories
// //   // -----------------------------
// //   const fetchSubCategories = async () => {
// //     console.log("api called Here");

// //     try {
// //       setLoading(true);

// //       const response = await apiCall(API_ENDPOINTS.SUBCATEGORY.GET_ALL, "GET");

// //       const allData = response?.data || [];
// //       console.log("Alll Sub cat Data", allData);

// //       // Filter subcategories by matching categoryId
// //       const filtered = allData.filter(
// //         (item) => item?.category?._id === categoryId,
// //       );

// //       setSubCategories(filtered);

// //       if (filtered.length > 0) {
// //         setCategoryInfo(filtered[0].category);
// //       }
// //     } catch (error) {
// //       console.error("Error fetching subcategories:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     if (categoryId) {
// //       fetchSubCategories();
// //     }
// //   }, [categoryId]);

// //   if (!categoryId) {
// //     return (
// //       <h4 className="text-center py-5 fw-light text-muted">
// //         Select a Category
// //       </h4>
// //     );
// //   }

// //   return (
// //     <div className="py-5 bg-white" style={{ minHeight: "100vh" }}>
// //       <Container>
// //         {/* HEADER */}
// //         <div className="text-left mb-5">
// //           <h2 className="fw-bold mb-2 h3">
// //             {categoryInfo?.categoryName || "Category"} Topics
// //           </h2>

// //           <p className="text-muted small text-uppercase tracking-widest">
// //             Selected Curations
// //           </p>

// //           <div
// //             style={{
// //               width: "30px",
// //               height: "3px",
// //               backgroundColor: "#d4af37",
// //               borderRadius: "10px",
// //             }}
// //           />
// //         </div>

// //         {/* LOADING */}
// //         {loading ? (
// //           <div className="text-center py-5">
// //             <Spinner animation="border" />
// //           </div>
// //         ) : subCategories.length === 0 ? (
// //           <div className="text-center py-5 text-muted">
// //             No Subcategories Found
// //           </div>
// //         ) : (
// //           <Row className="g-3">
// //             {subCategories.map((item) => {
// //               const slug = item.subCategoryName
// //                 .toLowerCase()
// //                 .replace(/\s+/g, "-");

// //               return (
// //                 <Col key={item._id} lg={4} md={6}>
// //                   <Card
// //                     className="h-100 border-0 shadow-sm subtopic-card"
// //                     onClick={() => navigate(`/category/${categoryId}/${slug}`)}
// //                   >
// //                     <Card.Body className="p-3 d-flex align-items-center">
// //                       <div className="sub-icon me-3">
// //                         <img
// //                           src={`${BASE_URL}${item.icon}`}
// //                           alt={item.subCategoryName}
// //                           className="sub-icon-img"
// //                         />
// //                       </div>

// //                       <div className="overflow-hidden">
// //                         <h6 className="fw-bold mb-0 text-truncate text-dark">
// //                           {item.subCategoryName}
// //                         </h6>
// //                         <small
// //                           className="text-muted opacity-75"
// //                           style={{ fontSize: "0.75rem" }}
// //                         >
// //                           Explore Deeply
// //                         </small>
// //                       </div>
// //                     </Card.Body>
// //                   </Card>
// //                 </Col>
// //               );
// //             })}
// //           </Row>
// //         )}
// //       </Container>

// //       {/* STYLES */}
// //       <style>{`
// //         .tracking-widest {
// //           letter-spacing: 2px;
// //           font-size: 0.7rem;
// //           font-weight: 700;
// //         }

// //         .sub-icon {
// //           width: 40px;
// //           height: 40px;
// //           border-radius: 10px;
// //           background: #f8f9fa;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           flex-shrink: 0;
// //           overflow: hidden;
// //         }

// //         .sub-icon-img {
// //           width: 100%;
// //           height: 100%;
// //           object-fit: cover;
// //         }

// //         .subtopic-card {
// //           transition: all 0.25s ease;
// //           cursor: pointer;
// //           border-radius: 12px;
// //           background: #fff;
// //           border: 1px solid #f8fafc !important;
// //         }

// //         .subtopic-card:hover {
// //           transform: translateY(-3px);
// //           box-shadow: 0 10px 20px rgba(0,0,0,0.06) !important;
// //           border-left: 4px solid #d4af37 !important;
// //           background: #fafafa;
// //         }

// //         h6 {
// //           font-size: 0.9rem;
// //           letter-spacing: -0.2px;
// //         }

// //         @media (max-width: 768px) {
// //           .h3 { font-size: 1.4rem; }
// //         }
// //       `}</style>
// //     </div>
// //   );
// // };

// // export default ArticlePage;
// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
// // API_BASE_URL ko config se import karein
// import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../config/api";

// const ArticlePage = () => {
//   const { categoryId } = useParams();
//   const navigate = useNavigate();

//   const [subCategories, setSubCategories] = useState([]);
//   const [categoryInfo, setCategoryInfo] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const fetchSubCategories = async () => {
//     try {
//       setLoading(true);
//       const response = await apiCall(API_ENDPOINTS.SUBCATEGORY.GET_ALL, "GET");

//       const allData = response?.data || [];

//       // Filter subcategories by matching categoryId
//       const filtered = allData.filter(
//         (item) => item?.category?._id === categoryId,
//       );

//       setSubCategories(filtered);

//       if (filtered.length > 0) {
//         setCategoryInfo(filtered[0].category);
//       }
//     } catch (error) {
//       console.error("Error fetching subcategories:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (categoryId) {
//       fetchSubCategories();
//     }
//   }, [categoryId]);

//   if (!categoryId) {
//     return (
//       <h4 className="text-center py-5 fw-light text-muted">
//         Select a Category
//       </h4>
//     );
//   }

//   return (
//     <div className="py-5 bg-white" style={{ minHeight: "100vh" }}>
//       <Container>
//         {/* HEADER */}
//         <div className="text-left mb-5">
//           <h2 className="fw-bold mb-2 h3">
//             {categoryInfo?.categoryName || "Category"} Topics
//           </h2>

//           <p className="text-muted small text-uppercase tracking-widest">
//             Selected Curations
//           </p>

//           <div
//             style={{
//               width: "30px",
//               height: "3px",
//               backgroundColor: "#d4af37",
//               borderRadius: "10px",
//             }}
//           />
//         </div>

//         {/* LOADING */}
//         {loading ? (
//           <div className="text-center py-5">
//             <Spinner animation="border" />
//           </div>
//         ) : subCategories.length === 0 ? (
//           <div className="text-center py-5 text-muted">
//             No Subcategories Found
//           </div>
//         ) : (
//           <Row className="g-3">
//             {subCategories.map((item) => {
//               const slug = item.subCategoryName
//                 .toLowerCase()
//                 .replace(/\s+/g, "-");

//               // IMAGE LOGIC: Check if it's already a full URL or a relative path
//               const iconSrc = item.icon?.startsWith("http")
//                 ? item.icon
//                 : `${API_BASE_URL}${item.icon}`;

//               return (
//                 <Col key={item._id} lg={4} md={6}>
//                   <Card
//                     className="h-100 border-0 shadow-sm subtopic-card"
//                     onClick={() => navigate(`/category/${categoryId}/${slug}`)}>
//                     <Card.Body className="p-3 d-flex align-items-center">
//                       <div className="sub-icon me-3">
//                         <img
//                           src={iconSrc}
//                           alt={item.subCategoryName}
//                           className="sub-icon-img"
//                           onError={(e) => {
//                             e.target.src =
//                               "https://via.placeholder.com/50?text=Sub";
//                           }}
//                         />
//                       </div>

//                       <div className="overflow-hidden">
//                         <h6 className="fw-bold mb-0 text-truncate text-dark">
//                           {item.subCategoryName}
//                         </h6>
//                         <small
//                           className="text-muted opacity-75"
//                           style={{ fontSize: "0.75rem" }}>
//                           Explore Deeply
//                         </small>
//                       </div>
//                     </Card.Body>
//                   </Card>
//                 </Col>
//               );
//             })}
//           </Row>
//         )}
//       </Container>

//       {/* STYLES (UI UNCHANGED) */}
//       <style>{`
//         .tracking-widest {
//           letter-spacing: 2px;
//           font-size: 0.7rem;
//           font-weight: 700;
//         }

//         .sub-icon {
//           width: 40px;
//           height: 40px;
//           border-radius: 10px;
//           background: #f8f9fa;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           flex-shrink: 0;
//           overflow: hidden;
//         }

//         .sub-icon-img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         .subtopic-card {
//           transition: all 0.25s ease;
//           cursor: pointer;
//           border-radius: 12px;
//           background: #fff;
//           border: 1px solid #f8fafc !important;
//         }

//         .subtopic-card:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 10px 20px rgba(0,0,0,0.06) !important;
//           border-left: 4px solid #d4af37 !important;
//           background: #fafafa;
//         }

//         h6 {
//           font-size: 0.9rem;
//           letter-spacing: -0.2px;
//         }

//         @media (max-width: 768px) {
//           .h3 { font-size: 1.4rem; }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ArticlePage;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../config/api";

const Articles = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const [subCategories, setSubCategories] = useState([]);
  const [categoryInfo, setCategoryInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSubCategories = async () => {
    try {
      setLoading(true);
      const response = await apiCall(API_ENDPOINTS.SUBCATEGORY.GET_ALL, "GET");
      const allData = response?.data || [];

      // Filter subcategories by matching categoryId
      const filtered = allData.filter(
        (item) => item?.category?._id === categoryId,
      );

      setSubCategories(filtered);

      if (filtered.length > 0) {
        setCategoryInfo(filtered[0].category);
      }
    } catch (error) {
      console.error("Error fetching subcategories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (categoryId) {
      fetchSubCategories();
    }
  }, [categoryId]);

  if (!categoryId)
    return <h4 className="text-center py-5">Select a Category</h4>;

  return (
    <div className="py-5 bg-white" style={{ minHeight: "100vh" }}>
      <Container>
        {/* HEADER */}
        <div className="text-left mb-5">
          <h2 className="fw-bold mb-2 h3">
            {categoryInfo?.categoryName || "Category"} Topics
          </h2>
          <p className="text-muted small text-uppercase tracking-widest">
            Selected Curations
          </p>
          <div
            style={{
              width: "30px",
              height: "3px",
              backgroundColor: "#d4af37",
              borderRadius: "10px",
            }}
          />
        </div>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" />
          </div>
        ) : subCategories.length === 0 ? (
          <div className="text-center py-5 text-muted">No Topics Found</div>
        ) : (
          <Row className="g-3">
            {subCategories.map((item) => {
              const slug = item.subCategoryName
                .toLowerCase()
                .replace(/\s+/g, "-");

              // Image logic (Cloudinary vs Local)
              const iconSrc = item.icon?.startsWith("http")
                ? item.icon
                : `${API_BASE_URL}${item.icon}`;

              return (
                <Col key={item._id} lg={4} md={6}>
                  <Card
                    className="h-100 border-0 shadow-sm subtopic-card"
                    style={{ cursor: "pointer" }}
                    onClick={() =>
                      navigate("/filtered-articles", {
                        state: {
                          type: "subcategory",
                          slug: slug,
                          title: item.subCategoryName,
                        },
                      })
                    }>
                    <Card.Body className="p-3 d-flex align-items-center">
                      <div className="sub-icon me-3">
                        <img
                          src={iconSrc}
                          alt={item.subCategoryName}
                          className="sub-icon-img"
                        />
                      </div>
                      <div className="overflow-hidden">
                        <h6 className="fw-bold mb-0 text-truncate text-dark">
                          {item.subCategoryName}
                        </h6>
                        <small
                          className="text-muted opacity-75"
                          style={{ fontSize: "0.75rem" }}>
                          Explore Deeply
                        </small>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        )}
      </Container>

      <style>{`
        .tracking-widest { letter-spacing: 2px; font-size: 0.7rem; font-weight: 700; }
        .sub-icon { width: 40px; height: 40px; border-radius: 10px; background: #f8f9fa; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden; }
        .sub-icon-img { width: 100%; height: 100%; object-fit: cover; }
        .subtopic-card { transition: all 0.25s ease; border-radius: 12px; border: 1px solid #f8fafc !important; }
        .subtopic-card:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,0.06) !important; border-left: 4px solid #d4af37 !important; background: #fafafa; }
      `}</style>
    </div>
  );
};

export default Articles;