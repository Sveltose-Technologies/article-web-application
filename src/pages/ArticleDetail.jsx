// // // import { Container, Row, Col, Image, Button } from "react-bootstrap";
// // // import { useLocation, useNavigate } from "react-router-dom";

// // // const ArticleDetail = () => {
// // //   const navigate = useNavigate();
// // //   const { state } = useLocation();

// // //   const article = state || {
// // //     title: "Article Title",
// // //     category: "Insight",
// // //     image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800",
// // //   };

// // //   return (
// // //     <Container className="py-5">
// // //       <Row className="justify-content-center">
// // //         <Col lg={9}>
// // //           {/* Back */}
// // //           <Button
// // //             variant="link"
// // //             className="p-0 mb-4 fw-bold text-decoration-none"
// // //             onClick={() => navigate(-1)}>
// // //             ← Back to Articles
// // //           </Button>

// // //           {/* Category */}
// // //           <div className="mb-2">
// // //             <span className="text-warning fw-bold text-uppercase small">
// // //               {article.category}
// // //             </span>
// // //           </div>

// // //           {/* Title */}
// // //           <h1 className="mb-4">{article.title}</h1>

// // //           {/* Image (CONTROLLED SIZE) */}
// // //           <div className="mb-5 text-center">
// // //             <Image
// // //               src={article.image}
// // //               alt={article.title}
// // //               className="rounded shadow-sm"
// // //               style={{
// // //                 maxHeight: "420px",
// // //                 width: "100%",
// // //                 objectFit: "cover",
// // //               }}
// // //               fluid
// // //             />
// // //           </div>

// // //           {/* ARTICLE BODY – SAME FOR ALL */}
// // //           <div className="article-body">
// // //             <p className="lead">
// // //               This article provides a deep dive into concepts that are shaping
// // //               the future of professionals and creators worldwide.
// // //             </p>

// // //             <p>
// // //               In today’s fast-moving digital environment, understanding these
// // //               ideas is essential. This content is designed to give clarity,
// // //               direction, and practical insight regardless of industry.
// // //             </p>

// // //             <h3 className="mt-5 mb-3">Key Takeaways</h3>

// // //             <ul>
// // //               <li>Focus on long-term value, not short-term trends</li>
// // //               <li>Consistency beats intensity</li>
// // //               <li>Learning and adaptability are essential</li>
// // //             </ul>

// // //             <blockquote className="border-start border-4 border-warning ps-4 my-5 fst-italic text-muted">
// // //               Quality content is about trust, not just information.
// // //             </blockquote>

// // //             <p>
// // //               This same detailed explanation appears for every article, while
// // //               the title and image change based on what the user clicks.
// // //             </p>
// // //           </div>
// // //         </Col>
// // //       </Row>
// // //     </Container>
// // //   );
// // // };

// // // export default ArticleDetail;

// // // import { Container, Row, Col, Image, Button } from "react-bootstrap";
// // // import { useLocation, useNavigate } from "react-router-dom";

// // // const ArticleDetail = () => {
// // //   const navigate = useNavigate();
// // //   const { state } = useLocation();

// // //   const article = state || {
// // //     title: "Article Details",
// // //     category: "Insight",
// // //     image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800",
// // //   };

// // //   return (
// // //     <Container className="py-5">
// // //       <Row className="justify-content-center">
// // //         <Col lg={9}>
// // //           <Button
// // //             variant="link"
// // //             className="p-0 mb-4 fw-bold text-decoration-none text-accent"
// // //             onClick={() => navigate(-1)}>
// // //             ← Back to Articles
// // //           </Button>

// // //           <div className="mb-2">
// // //             <span className="text-accent fw-bold text-uppercase small">
// // //               {article.category}
// // //             </span>
// // //           </div>

// // //           <h1 className="display-5 mb-4">{article.title}</h1>

// // //           <div className="mb-5">
// // //             <Image
// // //               src={article.image}
// // //               alt={article.title}
// // //               className="rounded-video shadow-sm w-100 object-fit-cover"
// // //               style={{ maxHeight: "450px" }} // Sirf height control ke liye
// // //               fluid
// // //             />
// // //           </div>

// // //           <div className="article-body">
// // //             <p className="lead text-dark mb-4">
// // //               Detailed exploration of {article.title} and its impact on the
// // //               modern landscape.
// // //             </p>
// // //             <p className="text-muted">
// // //               In today’s fast-moving digital environment, understanding these
// // //               ideas is essential for success. This content is designed to give
// // //               clarity and practical insight.
// // //             </p>

// // //             <h3 className="mt-5 mb-3">Key Strategic Takeaways</h3>
// // //             <ul className="text-muted">
// // //               <li className="mb-2">
// // //                 Prioritize long-term value over temporary trends.
// // //               </li>
// // //               <li className="mb-2">
// // //                 Maintain consistency in strategy and execution.
// // //               </li>
// // //               <li className="mb-2">
// // //                 Continuous learning is the key to adaptability.
// // //               </li>
// // //             </ul>

// // //             <blockquote className="border-start border-4 border-warning ps-4 my-5 fst-italic text-dark bg-light p-4 rounded-3">
// // //               "Quality content builds trust, and trust is the ultimate currency
// // //               of the digital age."
// // //             </blockquote>
// // //           </div>
// // //         </Col>
// // //       </Row>
// // //     </Container>
// // //   );
// // // };

// // // export default ArticleDetail;

// // import {
// //   Container,
// //   Row,
// //   Col,
// //   Image,
// //   Button,
// //   Form,
// //   ListGroup,
// //   InputGroup,
// // } from "react-bootstrap";
// // import { useLocation, useNavigate, Link } from "react-router-dom";
// // import {
// //   CiUser,
// //   CiCalendar,
// //   CiFolderOn,
// //   CiChat1,
// //   CiSearch,
// // } from "react-icons/ci";
// // import { useEffect, useState } from "react";
// // import { API_ENDPOINTS, apiCall } from "../config/api";

// // const ArticleDetail = () => {
// //   const navigate = useNavigate();
// //   const { state } = useLocation();
// //   const [categories, setCategories] = useState([]);
// //   console.log("Categories state:", categories);

// //   const article = state || {
// //     title: "The Advantages of Using MS Square Pipes by Utkarsh India",
// //     category: "Business",
// //     image:
// //       "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200",
// //   };

// //   const getCategories = async () => {
// //     try {
// //       const res = await apiCall(API_ENDPOINTS.CATEGORY.GET_ALL);

// //       // If the response is { status: true, categories: [...] }
// //       const dataArray =
// //         res?.categories || res?.data || (Array.isArray(res) ? res : []);

// //       const activeCategories = dataArray.filter(
// //         (cat) => cat.status === "active",
// //       );
// //       console.log("Ritu raj is the boy ", activeCategories);

// //       setCategories(activeCategories);
// //     } catch (error) {
// //       console.error("Error fetching categories", error);
// //     }
// //   };

// //   useEffect(() => {
// //     getCategories();
// //   }, []);

// //   return (
// //     <div className="bg-light py-5">
// //       <Container>
// //         <Row className="gy-4">
// //           {/* LEFT COLUMN: MAIN CONTENT */}
// //           <Col lg={8}>
// //             <div className="bg-white p-4 p-md-5 rounded-video shadow-sm">
// //               <div className="mb-3">
// //                 <span className="text-accent fw-bold text-uppercase small tracking-wider">
// //                   {article.category}
// //                 </span>
// //               </div>
// //               <h1 className="display-5 fw-bold mb-4">{article.title}</h1>

// //               {/* Top Banner Ad */}
// //               <div className="bg-premium-dark text-white p-4 rounded-3 mb-4 text-center shadow-sm">
// //                 <h5 className="mb-0">ADVERTISEMENT: Special Offer 60% OFF</h5>
// //               </div>

// //               <div className="mb-4 text-center">
// //                 <Image
// //                   src={article.image}
// //                   alt={article.title}
// //                   className="rounded-3 w-100 object-fit-cover shadow-sm"
// //                   style={{ maxHeight: "400px" }}
// //                   fluid
// //                 />
// //               </div>

// //               <div className="article-content text-muted lh-lg">
// //                 <p>
// //                   The demand for materials that balance strength, durability,
// //                   and cost-efficiency is at high all the time. MS square pipes
// //                   are among the most versatile and widely used materials, prized
// //                   for strength and durability.
// //                 </p>

// //                 <h2 className="text-primary fw-bold mt-5 mb-3">
// //                   The Key Advantages of MS Square Pipes
// //                 </h2>
// //                 <p>
// //                   1. <strong>Superior Strength and Durability:</strong>{" "}
// //                   Manufactured from high-quality mild steel, these pipes are
// //                   designed to repel heavy loads and harsh conditions.
// //                 </p>
// //                 <p>
// //                   2. <strong>Versatility Across Applications:</strong> MS square
// //                   pipes are incredibly versatile, offering flexibility for
// //                   industrial applications such as scaffolding and furniture.
// //                 </p>

// //                 <ul className="my-4">
// //                   <li className="mb-2">
// //                     Construction: Used in scaffolding and building frameworks
// //                   </li>
// //                   <li className="mb-2">
// //                     Furniture: Preferred for modern furniture design
// //                   </li>
// //                   <li className="mb-2">
// //                     Agriculture: Useful in irrigation and fencing
// //                   </li>
// //                 </ul>

// //                 <h2 className="text-primary fw-bold mt-5 mb-3">Wrapping Up</h2>
// //                 <p>
// //                   The cost-effectiveness, versatility, and aesthetic appeal make
// //                   MS square pipes a necessary material in modern industry and
// //                   construction geography.
// //                 </p>
// //               </div>

// //               {/* Metadata Section (Matching your Image) */}
// //               <div className="py-3 border-top border-bottom mt-5 d-flex flex-wrap gap-4 text-muted small bg-light px-3 rounded-3">
// //                 <div className="d-flex align-items-center gap-1">
// //                   <CiUser className="text-accent fw-bold" /> <span>Kevin</span>
// //                 </div>
// //                 <div className="d-flex align-items-center gap-1">
// //                   <CiCalendar className="text-accent fw-bold" />{" "}
// //                   <span>September 12, 2025</span>
// //                 </div>
// //                 <div className="d-flex align-items-center gap-1">
// //                   <CiFolderOn className="text-accent fw-bold" />{" "}
// //                   <span>{article.category}</span>
// //                 </div>
// //                 <div className="d-flex align-items-center gap-1">
// //                   <CiChat1 className="text-accent fw-bold" />{" "}
// //                   <span>Leave a Comment</span>
// //                 </div>
// //               </div>

// //               {/* Footer Navigation */}
// //               <div className="mt-4 p-3 bg-light rounded-3">
// //                 <Button
// //                   variant="link"
// //                   className="text-decoration-none text-dark fw-bold p-0 small"
// //                 >
// //                   ← Florence Beyond the Museums Is an Artistic Masterpiece
// //                 </Button>
// //               </div>

// //               {/* Leave a Reply */}
// //               <div className="mt-5 pt-4">
// //                 <h3 className="fw-bold mb-3">Leave a Reply</h3>
// //                 <p className="small text-muted mb-0">
// //                   You must be{" "}
// //                   <Link to="/membership" className="text-accent fw-bold">
// //                     logged in
// //                   </Link>{" "}
// //                   to post a comment.
// //                 </p>
// //               </div>
// //             </div>
// //           </Col>

// //           {/* RIGHT COLUMN: SIDEBAR */}
// //           <Col lg={4}>
// //             {/* zIndex: 0 and top: 120px ensures it stays BELOW the header */}
// //             <div className="sticky-top" style={{ top: "120px", zIndex: "0" }}>
// //               {/* Search Widget */}
// //               <div className="bg-white p-4 rounded-video shadow-sm mb-4 border">
// //                 <h5 className="fw-bold mb-3 border-bottom pb-2 text-dark">
// //                   Search
// //                 </h5>
// //                 <InputGroup className="bg-light rounded-pill border overflow-hidden px-2 py-1">
// //                   <Form.Control
// //                     type="search"
// //                     placeholder="Search..."
// //                     className="bg-light border-0 shadow-none small"
// //                   />
// //                   <Button
// //                     variant="link"
// //                     className="text-dark border-0 p-0 ps-1 d-flex align-items-center"
// //                   >
// //                     <CiSearch size={20} />
// //                   </Button>
// //                 </InputGroup>
// //               </div>

// //               {/* Recent Posts */}
// //               <div className="bg-white p-4 rounded-video shadow-sm mb-4 border">
// //                 <h5 className="fw-bold mb-3 border-bottom pb-2 text-dark">
// //                   Recent Posts
// //                 </h5>
// //                 <ListGroup variant="flush">
// //                   <ListGroup.Item className="border-0 px-0 py-2 small border-bottom-dotted">
// //                     <Link to="#" className="text-decoration-none text-muted">
// //                       The Advantages of Using MS Square Pipes by Utkarsh India
// //                     </Link>
// //                   </ListGroup.Item>
// //                   <ListGroup.Item className="border-0 px-0 py-2 small">
// //                     <Link to="#" className="text-decoration-none text-muted">
// //                       Florence Beyond the Museums Is an Artistic Masterpiece
// //                     </Link>
// //                   </ListGroup.Item>
// //                   <ListGroup.Item className="border-0 px-0 py-2 small">
// //                     <Link to="#" className="text-decoration-none text-muted">
// //                       Crafting Masterpieces: How Film Editing Shapes Movies
// //                     </Link>
// //                   </ListGroup.Item>
// //                   <ListGroup.Item className="border-0 px-0 py-2 small">
// //                     <Link to="#" className="text-decoration-none text-muted">
// //                       Maximising Customer Satisfaction with CRM Tools
// //                     </Link>
// //                   </ListGroup.Item>
// //                   <ListGroup.Item className="border-0 px-0 py-2 small">
// //                     <Link to="#" className="text-decoration-none text-muted">
// //                       3 Best Cuban Eats in Miami
// //                     </Link>
// //                   </ListGroup.Item>
// //                 </ListGroup>
// //               </div>

// //               {/* Recent Comments */}
// //               <div className="bg-white p-4 rounded-video shadow-sm mb-4 border">
// //                 <h5 className="fw-bold mb-3 border-bottom pb-2 text-dark">
// //                   Recent Comments
// //                 </h5>
// //                 <p className="small text-muted mb-0">No comments to show.</p>
// //               </div>

// //               {/* Archives */}
// //               <div className="bg-white p-4 rounded-video shadow-sm mb-4 border">
// //                 <h5 className="fw-bold mb-3 border-bottom pb-2 text-dark">
// //                   Archives
// //                 </h5>
// //                 <ListGroup variant="flush">
// //                   {[
// //                     "September 2025",
// //                     "May 2025",
// //                     "November 2024",
// //                     "July 2024",
// //                     "October 2023",
// //                   ].map((item) => (
// //                     <ListGroup.Item
// //                       key={item}
// //                       className="border-0 px-0 py-1 small"
// //                     >
// //                       <Link to="#" className="text-decoration-none text-muted">
// //                         • {item}
// //                       </Link>
// //                     </ListGroup.Item>
// //                   ))}
// //                 </ListGroup>
// //               </div>

// //               {/* Categories */}
// //               {/* Categories Sidebar Widget */}
// //               <div className="bg-white p-4 rounded-video shadow-sm border">
// //                 <h5 className="fw-bold mb-3 border-bottom pb-2 text-dark">
// //                   Categories
// //                 </h5>
// //                 <ListGroup variant="flush">
// //                   {categories.length > 0 ? (
// //                     categories.map((cat) => (
// //                       <ListGroup.Item
// //                         key={cat._id}
// //                         className="border-0 px-0 py-1 small"
// //                       >
// //                         <Link
// //                           to={`/articles/${cat.categoryName.toLowerCase().replace(/\s+/g, "-")}`}
// //                           className="text-decoration-none text-muted d-flex align-items-center category-link"
// //                         >
// //                           <span className="me-2 text-accent">•</span>
// //                           {cat.categoryName}
// //                         </Link>
// //                       </ListGroup.Item>
// //                     ))
// //                   ) : (
// //                     <div className="text-center py-3">
// //                       {/* Changed text-light to text-primary so you can actually see the spinner */}
// //                       <div
// //                         className="spinner-border spinner-border-sm text-primary mb-2"
// //                         role="status"
// //                       ></div>
// //                       <p className="small text-muted mb-0">
// //                         No active categories found.
// //                       </p>
// //                     </div>
// //                   )}
// //                 </ListGroup>

// //                 <style>{`
// //     .category-link { transition: color 0.2s ease; }
// //     .category-link:hover { color: #d4af37 !important; }
// //   `}</style>
// //               </div>
// //             </div>
// //           </Col>
// //         </Row>
// //       </Container>
// //     </div>
// //   );
// // };

// // export default ArticleDetail;

// import React, { useEffect, useState } from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Image,
//   Button,
//   Form,
//   ListGroup,
//   InputGroup,
//   Spinner,
// } from "react-bootstrap";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import {
//   CiUser,
//   CiCalendar,
//   CiFolderOn,
//   CiChat1,
//   CiSearch,
// } from "react-icons/ci";
// import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../config/api";

// const ArticleDetail = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const params = useParams();
//   // route param fallback (support id, articleId, _id or first param)
//   const routeArticleId =
//     params.id ||
//     params.articleId ||
//     params._id ||
//     Object.values(params)[0] ||
//     null;

//   const [article, setArticle] = useState(location.state || null);
//   const [categories, setCategories] = useState([]);
//   const [recentPosts, setRecentPosts] = useState([]);
//   const [recentComments, setRecentComments] = useState([]);
//   const [archives, setArchives] = useState([]);
//   const [loadingSidebar, setLoadingSidebar] = useState(true);

//   const [commentText, setCommentText] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     fetchSidebarData();
//     // If article not passed via state, try to fetch it by route param
//     const ensureArticle = async () => {
//       if ((!article || !(article._id || article.id)) && routeArticleId) {
//         try {
//           // If routeArticleId looks like a Mongo ObjectId (24 hex chars), try GET_BY_ID
//           const isObjectId = /^[a-fA-F0-9]{24}$/.test(routeArticleId);
//           if (isObjectId) {
//             const res = await apiCall(
//               API_ENDPOINTS.ARTICLE.GET_BY_ID(routeArticleId),
//             );
//             const fetched = res?.article || res?.data || res;
//             setArticle(fetched);
//             return;
//           }

//           // Fallback: fetch all articles and match by slugified title or id fields
//           const allRes = await apiCall(API_ENDPOINTS.ARTICLE.GET_ALL);
//           const allArticles =
//             allRes?.articles ||
//             allRes?.data ||
//             (Array.isArray(allRes) ? allRes : []);

//           const slugify = (s = "") =>
//             s
//               .toString()
//               .toLowerCase()
//               .trim()
//               .replace(/\s+/g, "-")
//               .replace(/[^a-z0-9\-]/g, "")
//               .replace(/-+/g, "-");

//           const found = allArticles.find((a) => {
//             const title = a?.title || a?.name || "";
//             return (
//               slugify(title) === slugify(routeArticleId) ||
//               a?._id === routeArticleId ||
//               a?.id === routeArticleId
//             );
//           });

//           if (found) {
//             setArticle(found);
//           } else {
//             console.error("Article not found by slug or id:", routeArticleId);
//           }
//         } catch (err) {
//           console.error("Failed to fetch article by id/slug:", err);
//         }
//       }
//     };

//     ensureArticle();
//     window.scrollTo(0, 0);
//   }, [article]);

//   const fetchSidebarData = async () => {
//     try {
//       setLoadingSidebar(true);
//       const [catRes, artRes, commRes] = await Promise.all([
//         apiCall(API_ENDPOINTS.CATEGORY.GET_ALL),
//         apiCall(API_ENDPOINTS.ARTICLE.GET_ALL),
//         apiCall(`${API_BASE_URL}/comment/get-all`),
//       ]);

//       setCategories(
//         (catRes?.categories || catRes?.data || []).filter(
//           (c) => c.status === "active",
//         ),
//       );

//       const allArts = artRes?.articles || artRes?.data || [];
//       setRecentPosts(allArts.slice(0, 5));

//       const arch = new Set();
//       allArts.forEach((a) => {
//         const d = new Date(a.createdAt);
//         arch.add(
//           d.toLocaleString("default", { month: "long", year: "numeric" }),
//         );
//       });
//       setArchives(Array.from(arch).slice(0, 5));

//       setRecentComments((commRes?.comments || []).slice(0, 5));
//     } catch (err) {
//       console.error("Sidebar Load Error:", err);
//     } finally {
//       setLoadingSidebar(false);
//     }
//   };

//   const handleCommentSubmit = async (e) => {
//     e.preventDefault();
//     const user = JSON.parse(localStorage.getItem("user"));
//     if (!user) return alert("Please login to post a comment.");
//     // Basic client-side validation
//     const trimmed = (commentText || "").trim();
//     if (!trimmed) return alert("Please enter a comment before posting.");

//     // Resolve article id (support route param fallback)
//     const articleId =
//       article?._id ||
//       article?.id ||
//       routeArticleId ||
//       (typeof article === "string" ? article : null);
//     if (!articleId) return alert("Article ID missing — cannot post comment.");

//     // Resolve user id with common fallbacks
//     const userId = user?._id || user?.id || user?.userId || null;
//     if (!userId) {
//       // If user object exists but missing id, force logout and ask to re-login
//       localStorage.removeItem("user");
//       localStorage.removeItem("authToken");
//       return alert(
//         "Your session appears invalid. Please log in again to post a comment.",
//       );
//     }

//     try {
//       setIsSubmitting(true);
//       const payload = {
//         userId,
//         articleId,
//         comment: trimmed,
//         status: "active",
//       };

//       // Debug: log payload and headers to help diagnose 400/500
//       console.debug("Posting comment payload:", payload);

//       await apiCall(API_ENDPOINTS.COMMENT.CREATE, {
//         method: "POST",
//         body: JSON.stringify(payload),
//       });

//       setCommentText("");
//       alert("Comment posted successfully!");
//       fetchSidebarData();
//     } catch (err) {
//       console.error("Comment post error:", err);
//       // If server returned structured response, show it; otherwise show status/message
//       const serverResp = err?.response;
//       const serverMsg =
//         serverResp?.message ||
//         (typeof serverResp === "string" ? serverResp : null);
//       const details =
//         serverMsg || (err.status ? `Status ${err.status}` : err.message);
//       // Include raw response for deeper debugging when available
//       const raw =
//         serverResp && typeof serverResp !== "string"
//           ? JSON.stringify(serverResp)
//           : serverResp || null;
//       alert(`${details}${raw ? "\n\nResponse: " + raw : ""}`);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const goToFilterPage = (type, value, title, id = null) => {
//     navigate("/filtered-articles", { state: { type, value, title, id } });
//   };

//   if (!article)
//     return (
//       <Container className="py-5 text-center">
//         <h4>Loading Article...</h4>
//       </Container>
//     );

//   return (
//     <div className="bg-light py-5" style={{ overflowX: "hidden" }}>
//       <Container>
//         <Row className="gy-4 align-items-start">
//           {/* LEFT COLUMN: MAIN CONTENT */}
//           <Col lg={8} md={12} className="pe-lg-5">
//             <div
//               className="bg-white p-4 p-md-5 rounded-4 shadow-sm"
//               style={{ wordBreak: "break-word", overflowWrap: "break-word" }}>
//               <div className="mb-3">
//                 <span className="text-warning fw-bold text-uppercase small">
//                   {article.category?.categoryName || article.category}
//                 </span>
//               </div>
//               <h1 className="display-6 fw-bold mb-4">{article.title}</h1>

//               <Image
//                 src={
//                   article.image ||
//                   (article.featureImage?.startsWith("http")
//                     ? article.featureImage
//                     : `${API_BASE_URL}/${article.featureImage}`)
//                 }
//                 className="rounded-3 w-100 mb-4 shadow-sm"
//                 style={{ maxHeight: "450px", objectFit: "cover" }}
//               />

//               <div className="article-content lh-lg text-secondary">
//                 <div dangerouslySetInnerHTML={{ __html: article.content }} />
//               </div>

//               <div className="py-3 border-top border-bottom mt-5 d-flex flex-wrap gap-4 text-muted small bg-light px-3 rounded-3">
//                 <div className="d-flex align-items-center gap-1">
//                   <CiUser className="text-warning" /> <span>Admin</span>
//                 </div>
//                 <div className="d-flex align-items-center gap-1">
//                   <CiCalendar className="text-warning" />{" "}
//                   <span>
//                     {new Date(
//                       article.createdAt || Date.now(),
//                     ).toLocaleDateString()}
//                   </span>
//                 </div>
//                 <div className="d-flex align-items-center gap-1">
//                   <CiFolderOn className="text-warning" />{" "}
//                   <span>
//                     {article.category?.categoryName || article.category}
//                   </span>
//                 </div>
//               </div>

//               <div className="mt-5 pt-4">
//                 <h3 className="fw-bold mb-3">Leave a Reply</h3>
//                 <Form onSubmit={handleCommentSubmit}>
//                   <Form.Group className="mb-3">
//                     <Form.Control
//                       as="textarea"
//                       rows={4}
//                       placeholder="Your comment..."
//                       value={commentText}
//                       onChange={(e) => setCommentText(e.target.value)}
//                       required
//                     />
//                   </Form.Group>
//                   <Button variant="dark" type="submit" disabled={isSubmitting}>
//                     {isSubmitting ? "Posting..." : "Post Comment"}
//                   </Button>
//                 </Form>
//               </div>
//             </div>
//           </Col>

//           {/* RIGHT COLUMN: SIDEBAR */}
//           <Col lg={4} md={12}>
//             <div className="sticky-top" style={{ top: "100px", zIndex: "1" }}>
//               {/* Search Widget */}
//               <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border">
//                 <h5 className="fw-bold mb-3 border-bottom pb-2">Search</h5>
//                 <InputGroup className="bg-light rounded-pill border overflow-hidden px-2 py-1">
//                   <Form.Control
//                     type="search"
//                     placeholder="Search..."
//                     className="bg-light border-0 shadow-none small"
//                   />
//                   <Button
//                     variant="link"
//                     className="text-dark border-0 p-0 ps-1">
//                     <CiSearch size={20} />
//                   </Button>
//                 </InputGroup>
//               </div>

//               {/* Recent Posts */}
//               <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border">
//                 <h5 className="fw-bold mb-3 border-bottom pb-2">
//                   Recent Posts
//                 </h5>
//                 <ListGroup variant="flush">
//                   {recentPosts.map((post) => (
//                     <ListGroup.Item
//                       key={post._id}
//                       action
//                       onClick={() =>
//                         navigate(`/article/${post._id}`, { state: post })
//                       }
//                       className="border-0 px-0 small py-2 text-muted bg-transparent">
//                       • {post.title}
//                     </ListGroup.Item>
//                   ))}
//                 </ListGroup>
//               </div>

//               {/* Recent Comments (No Username, Navigates to Post) */}
//               <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border">
//                 <h5 className="fw-bold mb-3 border-bottom pb-2">
//                   Recent Comments
//                 </h5>
//                 {recentComments.length > 0 ? (
//                   recentComments.map((c) => (
//                     <div
//                       key={c._id}
//                       className="small mb-2 border-bottom pb-2 hover-link-comment"
//                       onClick={() => {
//                         if (c.articleId) {
//                           navigate(`/article/${c.articleId._id}`, {
//                             state: c.articleId,
//                           });
//                         }
//                       }}>
//                       <span className="text-muted italic">"{c.comment}"</span>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="small text-muted">No comments yet.</p>
//                 )}
//               </div>

//               {/* Archives */}
//               <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border">
//                 <h5 className="fw-bold mb-3 border-bottom pb-2">Archives</h5>
//                 {archives.map((a) => (
//                   <div
//                     key={a}
//                     className="small py-2 hover-link text-muted"
//                     onClick={() => goToFilterPage("archive", a, a)}>
//                     • {a}
//                   </div>
//                 ))}
//               </div>

//               {/* Categories */}
//               <div className="bg-white p-4 rounded-4 shadow-sm border">
//                 <h5 className="fw-bold mb-3 border-bottom pb-2">Categories</h5>
//                 {categories.map((cat) => (
//                   <div
//                     key={cat._id}
//                     className="small py-2 hover-link text-muted"
//                     onClick={() =>
//                       goToFilterPage(
//                         "category",
//                         cat.categoryName,
//                         cat.categoryName,
//                         cat._id,
//                       )
//                     }>
//                     • {cat.categoryName}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </Col>
//         </Row>
//       </Container>
//       <style>{`
//         .hover-link { cursor: pointer; transition: 0.2s; }
//         .hover-link:hover { color: #d4af37 !important; padding-left: 5px; }
//         .hover-link-comment { cursor: pointer; transition: 0.2s; }
//         .hover-link-comment:hover { background-color: #f8f9fa; color: #d4af37 !important; }
//         .italic { font-style: italic; }
//         .article-content img { max-width: 100% !important; height: auto !important; border-radius: 8px; margin: 15px 0; }
//       `}</style>
//     </div>
//   );
// };

// export default ArticleDetail;

import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Image,
  Button,
  Form,
  ListGroup,
  InputGroup,
  Spinner,
} from "react-bootstrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  CiUser,
  CiCalendar,
  CiFolderOn,
  CiChat1,
  CiSearch,
} from "react-icons/ci";
import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../config/api";

const ArticleDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();

  // Route param fallback
  const routeArticleId =
    params.id ||
    params.articleId ||
    params._id ||
    Object.values(params)[0] ||
    null;

  const [article, setArticle] = useState(location.state || null);
  const [categories, setCategories] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [recentComments, setRecentComments] = useState([]);
  const [archives, setArchives] = useState([]);
  const [loadingSidebar, setLoadingSidebar] = useState(true);

  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- SEARCH STATES ---
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    fetchSidebarData();
    const ensureArticle = async () => {
      if ((!article || !(article._id || article.id)) && routeArticleId) {
        try {
          const isObjectId = /^[a-fA-F0-9]{24}$/.test(routeArticleId);
          if (isObjectId) {
            const res = await apiCall(
              API_ENDPOINTS.ARTICLE.GET_BY_ID(routeArticleId),
            );
            const fetched = res?.article || res?.data || res;
            setArticle(fetched);
            return;
          }

          const allRes = await apiCall(API_ENDPOINTS.ARTICLE.GET_ALL);
          const allArticles =
            allRes?.articles ||
            allRes?.data ||
            (Array.isArray(allRes) ? allRes : []);

          const slugify = (s = "") =>
            s
              .toString()
              .toLowerCase()
              .trim()
              .replace(/\s+/g, "-")
              .replace(/[^a-z0-9\-]/g, "")
              .replace(/-+/g, "-");

          const found = allArticles.find((a) => {
            const title = a?.title || a?.name || "";
            return (
              slugify(title) === slugify(routeArticleId) ||
              a?._id === routeArticleId ||
              a?.id === routeArticleId
            );
          });

          if (found) {
            setArticle(found);
          }
        } catch (err) {
          console.error("Failed to fetch article:", err);
        }
      }
    };

    ensureArticle();
    window.scrollTo(0, 0);
  }, [article, routeArticleId]);

  const fetchSidebarData = async () => {
    try {
      setLoadingSidebar(true);
      const [catRes, artRes, commRes] = await Promise.all([
        apiCall(API_ENDPOINTS.CATEGORY.GET_ALL),
        apiCall(API_ENDPOINTS.ARTICLE.GET_ALL),
        apiCall(`${API_BASE_URL}/comment/get-all`),
      ]);

      setCategories(
        (catRes?.categories || catRes?.data || []).filter(
          (c) => c.status === "active",
        ),
      );

      const allArts = artRes?.articles || artRes?.data || [];
      setRecentPosts(allArts.slice(0, 5));

      const arch = new Set();
      allArts.forEach((a) => {
        const d = new Date(a.createdAt);
        arch.add(
          d.toLocaleString("default", { month: "long", year: "numeric" }),
        );
      });
      setArchives(Array.from(arch).slice(0, 5));

      setRecentComments((commRes?.comments || []).slice(0, 5));
    } catch (err) {
      console.error("Sidebar Load Error:", err);
    } finally {
      setLoadingSidebar(false);
    }
  };

  // --- SEARCH LOGIC ---
  const handleSidebarSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const [artRes, catRes, subRes] = await Promise.all([
        apiCall(API_ENDPOINTS.ARTICLE.GET_ALL),
        apiCall(API_ENDPOINTS.CATEGORY.GET_ALL),
        apiCall(API_ENDPOINTS.SUBCATEGORY.GET_ALL),
      ]);

      const articles = (artRes?.articles || artRes?.data || [])
        .filter((a) => a.title.toLowerCase().includes(query.toLowerCase()))
        .map((item) => ({ ...item, type: "Article", display: item.title }));

      const categories = (catRes?.categories || catRes?.data || [])
        .filter((c) =>
          c.categoryName.toLowerCase().includes(query.toLowerCase()),
        )
        .map((item) => ({
          ...item,
          type: "Category",
          display: item.categoryName,
        }));

      const subCategories = (subRes?.subCategories || subRes?.data || [])
        .filter((s) =>
          s.subCategoryName.toLowerCase().includes(query.toLowerCase()),
        )
        .map((item) => ({
          ...item,
          type: "Subcategory",
          display: item.subCategoryName,
        }));

      setSearchResults(
        [...articles, ...categories, ...subCategories].slice(0, 8),
      );
    } catch (err) {
      console.error("Search Error:", err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Please login to post a comment.");
    const trimmed = (commentText || "").trim();
    if (!trimmed) return alert("Please enter a comment.");

    const articleId = article?._id || article?.id || routeArticleId;
    const userId = user?._id || user?.id || user?.userId;

    try {
      setIsSubmitting(true);
      const payload = { userId, articleId, comment: trimmed, status: "active" };
      await apiCall(API_ENDPOINTS.COMMENT.CREATE, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setCommentText("");
      alert("Comment posted successfully!");
      fetchSidebarData();
    } catch (err) {
      console.error("Comment post error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const goToFilterPage = (type, value, title, id = null) => {
    navigate("/filtered-articles", { state: { type, value, title, id } });
  };

  if (!article)
    return (
      <Container className="py-5 text-center">
        <Spinner animation="grow" variant="warning" />
        <h4 className="mt-3">Loading Article...</h4>
      </Container>
    );

  return (
    <div className="bg-light py-5" style={{ overflowX: "hidden" }}>
      <Container>
        <Row className="gy-4 align-items-start">
          {/* LEFT COLUMN: MAIN CONTENT */}
          <Col lg={8} md={12} className="pe-lg-5">
            <div
              className="bg-white p-4 p-md-5 rounded-4 shadow-sm"
              style={{ wordBreak: "break-word", overflowWrap: "break-word" }}>
              <div className="mb-3">
                <span className="text-warning fw-bold text-uppercase small">
                  {article.category?.categoryName || article.category}
                </span>
              </div>
              <h1 className="display-6 fw-bold mb-4">{article.title}</h1>

              <Image
                src={
                  article.image ||
                  (article.featureImage?.startsWith("http")
                    ? article.featureImage
                    : `${API_BASE_URL}/${article.featureImage}`)
                }
                className="rounded-3 w-100 mb-4 shadow-sm"
                style={{ maxHeight: "450px", objectFit: "cover" }}
              />

              <div className="article-content lh-lg text-secondary">
                <div dangerouslySetInnerHTML={{ __html: article.content }} />
              </div>

              <div className="py-3 border-top border-bottom mt-5 d-flex flex-wrap gap-4 text-muted small bg-light px-3 rounded-3">
                <div className="d-flex align-items-center gap-1">
                  <CiUser className="text-warning" /> <span>Admin</span>
                </div>
                <div className="d-flex align-items-center gap-1">
                  <CiCalendar className="text-warning" />{" "}
                  <span>
                    {new Date(
                      article.createdAt || Date.now(),
                    ).toLocaleDateString()}
                  </span>
                </div>
                <div className="d-flex align-items-center gap-1">
                  <CiFolderOn className="text-warning" />{" "}
                  <span>
                    {article.category?.categoryName || article.category}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-4">
                <h3 className="fw-bold mb-3">Leave a Reply</h3>
                <Form onSubmit={handleCommentSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder="Your comment..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      required
                    />
                  </Form.Group>
                  <Button variant="dark" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Posting..." : "Post Comment"}
                  </Button>
                </Form>
              </div>
            </div>
          </Col>

          {/* RIGHT COLUMN: SIDEBAR */}
          <Col lg={4} md={12}>
            <div className="sticky-top" style={{ top: "100px", zIndex: "10" }}>
              {/* --- SEARCH WIDGET --- */}
              <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border">
                <h5 className="fw-bold mb-3 border-bottom pb-2">Search</h5>
                <InputGroup className="bg-light rounded-pill border overflow-hidden px-2 py-1">
                  <Form.Control
                    type="search"
                    placeholder="Search articles, categories..."
                    className="bg-light border-0 shadow-none small"
                    value={searchQuery}
                    onChange={handleSidebarSearch}
                  />
                  <Button
                    variant="link"
                    className="text-dark border-0 p-0 ps-1">
                    {isSearching ? (
                      <Spinner animation="border" size="sm" variant="warning" />
                    ) : (
                      <CiSearch size={20} />
                    )}
                  </Button>
                </InputGroup>

                {/* Search Results List */}
                {searchResults.length > 0 && (
                  <ListGroup className="mt-2 shadow-sm border-0 result-container">
                    {searchResults.map((item, idx) => (
                      <ListGroup.Item
                        key={idx}
                        action
                        className="border-0 border-bottom py-2"
                        onClick={() => {
                          setSearchQuery("");
                          setSearchResults([]);
                          if (item.type === "Article") {
                            navigate(`/article/${item._id}`, { state: item });
                          } else if (item.type === "Category") {
                            goToFilterPage(
                              "category",
                              item.categoryName,
                              item.categoryName,
                              item._id,
                            );
                          } else if (item.type === "Subcategory") {
                            goToFilterPage(
                              "subcategory",
                              item.subCategoryName,
                              item.subCategoryName,
                              item._id,
                            );
                          }
                        }}>
                        <div
                          style={{ fontSize: "10px" }}
                          className="text-warning fw-bold text-uppercase">
                          {item.type}
                        </div>
                        <div className="small text-dark fw-semibold">
                          {item.display}
                        </div>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                )}
                {searchQuery.length >= 2 &&
                  !isSearching &&
                  searchResults.length === 0 && (
                    <div className="small text-muted mt-2 ps-2">
                      No results found.
                    </div>
                  )}
              </div>

              {/* Recent Posts */}
              <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border">
                <h5 className="fw-bold mb-3 border-bottom pb-2">
                  Recent Posts
                </h5>
                <ListGroup variant="flush">
                  {recentPosts.map((post) => (
                    <ListGroup.Item
                      key={post._id}
                      action
                      onClick={() =>
                        navigate(`/article/${post._id}`, { state: post })
                      }
                      className="border-0 px-0 small py-2 text-muted bg-transparent">
                      • {post.title}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>

              {/* Recent Comments */}
              <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border">
                <h5 className="fw-bold mb-3 border-bottom pb-2">
                  Recent Comments
                </h5>
                {recentComments.length > 0 ? (
                  recentComments.map((c) => (
                    <div
                      key={c._id}
                      className="small mb-2 border-bottom pb-2 hover-link-comment"
                      onClick={() => {
                        if (c.articleId) {
                          navigate(`/article/${c.articleId._id}`, {
                            state: c.articleId,
                          });
                        }
                      }}>
                      <span className="text-muted italic">"{c.comment}"</span>
                    </div>
                  ))
                ) : (
                  <p className="small text-muted">No comments yet.</p>
                )}
              </div>

              {/* Archives */}
              <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border">
                <h5 className="fw-bold mb-3 border-bottom pb-2">Archives</h5>
                {archives.map((a) => (
                  <div
                    key={a}
                    className="small py-2 hover-link text-muted"
                    onClick={() => goToFilterPage("archive", a, a)}>
                    • {a}
                  </div>
                ))}
              </div>

              {/* Categories */}
              <div className="bg-white p-4 rounded-4 shadow-sm border">
                <h5 className="fw-bold mb-3 border-bottom pb-2">Categories</h5>
                {categories.map((cat) => (
                  <div
                    key={cat._id}
                    className="small py-2 hover-link text-muted"
                    onClick={() =>
                      goToFilterPage(
                        "category",
                        cat.categoryName,
                        cat.categoryName,
                        cat._id,
                      )
                    }>
                    • {cat.categoryName}
                  </div>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <style>{`
        .hover-link { cursor: pointer; transition: 0.2s; }
        .hover-link:hover { color: #d4af37 !important; padding-left: 5px; }
        .hover-link-comment { cursor: pointer; transition: 0.2s; padding: 5px; border-radius: 5px; }
        .hover-link-comment:hover { background-color: #f8f9fa; color: #d4af37 !important; }
        .italic { font-style: italic; }
        .article-content img { max-width: 100% !important; height: auto !important; border-radius: 8px; margin: 15px 0; }
        .result-container { max-height: 300px; overflow-y: auto; z-index: 999; }
      `}</style>
    </div>
  );
};

export default ArticleDetail;