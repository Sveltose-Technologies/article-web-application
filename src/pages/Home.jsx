// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   Badge,
//   Button,
//   Image,
// } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { API_ENDPOINTS, apiCall } from "../config/api";
// import Contact from "./Contact";

// const Home = () => {
//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const API_BASE_URL = "https://lawnode.rxchartsquare.com";

//   // Helper function to generate slug from title
//   const generateSlug = (title) => {
//     return title
//       .toLowerCase()
//       .trim()
//       .replace(/[^\w\s-]/g, "")
//       .replace(/\s+/g, "-")
//       .replace(/-+/g, "-");
//   };

//   // Helper function to get full image URL
//   const getImageUrl = (imagePath) => {
//     if (!imagePath) return "https://via.placeholder.com/500?text=No+Image";
//     if (imagePath.startsWith("http")) return imagePath;
//     return `${API_BASE_URL}/${imagePath.replace(/\\/g, "/")}`;
//   };

//   // Fetch articles from API
//   useEffect(() => {
//     const fetchArticles = async () => {
//       try {
//         setLoading(true);
//         const response = await apiCall(API_ENDPOINTS.ARTICLE.GET_ALL);
        
//         // Handle array or object response
//         const articleData = Array.isArray(response) 
//           ? response 
//           : response.articles || response.data || [];
//         console.log('article data all response', articleData);
        
//         setArticles(articleData);
//         setError(null);
//       } catch (err) {
//         console.error("Error fetching articles:", err);
//         setError(err.message);
//         setArticles([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchArticles();
//   }, []);
// console.log('articles', articles);

//   // Filter articles by featured property
//   const trendingArticles = articles.filter(art => art.featured === false || art.featured === "false");
//   const featureArticles = articles.filter(art => art.featured === true || art.featured === "true");

//   return (
//     <main>
//       {/* Hero Section (UNCHANGED) */}
//       <div
//         className="bg-dark text-white py-5 mb-5"
//         style={{
//           backgroundImage:
//             'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200")',
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}>
//         <Container className="py-5 text-center">
//           <h1 className="text-white display-4 mb-3">
//             Insights, Stories & Ideas
//           </h1>
//           <p className="lead mb-4">
//             Subscribe to read our premium articles and latest updates.
//           </p>
         
//         </Container>
//       </div>

//       {/* Articles Grid (UNCHANGED UI) */}
//       <Container>
//         <div className="d-flex justify-content-between align-items-center mb-4">
//           <h2>Trending Articles</h2>
//           <div className="text-muted">{trendingArticles.length} Articles Found</div>
//         </div>

//         {loading ? (
//           <div className="text-center py-5">Loading articles...</div>
//         ) : error ? (
//           <div className="alert alert-danger">Error: {error}</div>
//         ) : trendingArticles.length > 0 ? (
//           <Row>
//             {trendingArticles.map((art) => (
//               <Col lg={4} md={6} sm={12} key={art._id} className="mb-4">
//                 <Card className="h-100 border-0 shadow-sm overflow-hidden">
//                   <Card.Img
//                     variant="top"
//                     src={getImageUrl(art.featureImage)}
//                     style={{ height: "220px", objectFit: "cover" }}
//                   />

//                   <Card.Body>
//                     <Badge bg="light" text="dark" className="mb-2 border">
//                       {art.category?.categoryName || "Uncategorized"}
//                     </Badge>

//                     <h4 className="mb-3 mt-1">{art.title}</h4>

//                     <p>
//                       A quick look at how {art.title.toLowerCase()} is changing
//                       the world as we know it today...
//                     </p>

//                     {/* ONLY LOGIC ADDED – UI SAME */}
//                     <Link
//                       to={`/article/${generateSlug(art.title)}`}
//                       state={{
//                         title: art.title,
//                         image: getImageUrl(art.featureImage),
//                         category: art.category?.categoryName || "Uncategorized",
//                         content: art.content,
//                       }}
//                       className="btn btn-link p-0 text-decoration-none fw-bold text-accent">
//                       Read Article →
//                     </Link>
//                   </Card.Body>
//                 </Card>
//               </Col>
//             ))}
//           </Row>
//         ) : (
//           <div className="text-center py-5">No trending articles found</div>
//         )}
     
//         <div className="d-flex justify-content-between align-items-center mb-4">
//           <h2>Feature Articles</h2>
//           <div className="text-muted">{featureArticles.length} Articles Found</div>
//         </div>

//         {featureArticles.length > 0 ? (
//           <Row>
//             {featureArticles.map((art) => (
//               <Col lg={4} md={6} sm={12} key={art._id} className="mb-4">
//                 <Card className="h-100 border-0 shadow-sm overflow-hidden">
//                   <Card.Img
//                     variant="top"
//                     src={getImageUrl(art.featureImage)}
//                     style={{ height: "220px", objectFit: "cover" }}
//                   />

//                   <Card.Body>
//                     <Badge bg="light" text="dark" className="mb-2 border">
//                       {art.category?.categoryName || "Uncategorized"}
//                     </Badge>

//                     <h4 className="mb-3 mt-1">{art.title}</h4>

//                     <p>
//                       A quick look at how {art.title.toLowerCase()} is changing
//                       the world as we know it today...
//                     </p>

//                     {/* ONLY LOGIC ADDED – UI SAME */}
//                     <Link
//                       to={`/article/${generateSlug(art.title)}`}
//                       state={{
//                         title: art.title,
//                         image: getImageUrl(art.featureImage),
//                         category: art.category?.categoryName || "Uncategorized",
//                         content: art.content,
//                       }}
//                       className="btn btn-link p-0 text-decoration-none fw-bold text-accent">
//                       Read Article →
//                     </Link>
//                   </Card.Body>
//                 </Card>
//               </Col>
//             ))}
//           </Row>
//         ) : (
//           <div className="text-center py-5">No featured articles found</div>
//         )}
       
//       </Container>
//       {/* 4. ACTUAL IMAGE BANNER AD SECTION */}
//       <section className="p-3 pt-4">
//         <div className=" overflow-hidden shadow-sm">
//           <Image
//             src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200"
//             className="w-100"
//             style={{ height: "400px", objectFit: "cover" }}
//             alt="Admin Promotional Banner"
//           />
//         </div>
//       </section>

//       <Contact />
//     </main>
//   );
// };

// export default Home;



import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  Image,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { API_ENDPOINTS, apiCall, API_BASE_URL } from "../config/api";
import Contact from "./Contact";

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to generate slug from title
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  // Helper function to get full image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/500?text=No+Image";
    if (imagePath.startsWith("http")) return imagePath;
    return `${API_BASE_URL}/${imagePath.replace(/\\/g, "/")}`;
  };

  // Fetch articles from API
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const response = await apiCall(API_ENDPOINTS.ARTICLE.GET_ALL);
        
        const articleData = Array.isArray(response) 
          ? response 
          : response.articles || response.data || [];
        
        setArticles(articleData);
        setError(null);
      } catch (err) {
        console.error("Error fetching articles:", err);
        setError(err.message);
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  // Filter articles: Handles both Boolean and String "false"/"true" from API
  const trendingArticles = articles.filter(art => art.featured === false || art.featured === "false");
  const featureArticles = articles.filter(art => art.featured === true || art.featured === "true");

  return (
    <main>
      {/* Responsive Banner Styles */}
      <style>{`
        .responsive-hero {
          min-height: 450px;
          display: flex;
          align-items: center;
          transition: all 0.3s ease;
        }
        .bottom-ad-banner {
          height: 400px;
          object-fit: cover;
          width: 100%;
          border-radius: 8px;
        }
        @media (max-width: 768px) {
          .responsive-hero {
            min-height: 140px; /* Reduced height for mobile */
          }
          .bottom-ad-banner {
            height: 140px; /* Reduced height for mobile */
          }
          .hero-title {
            font-size: 1.8rem !important;
          }
          .hero-text {
            font-size: 1rem !important;
          }
        }
      `}</style>

      {/* Hero Section */}
      <div
        className="bg-dark text-white mb-5 responsive-hero"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        <Container className="text-center">
          <h1 className="text-white display-4 mb-3 hero-title">
            Insights, Stories & Ideas
          </h1>
          <p className="lead mb-0 hero-text">
            Subscribe to read our premium articles and latest updates.
          </p>
        </Container>
      </div>

      <Container>
        {/* Trending Articles Section */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Trending Articles</h2>
          <div className="text-muted small">{trendingArticles.length} Articles Found</div>
        </div>

        {loading ? (
          <div className="text-center py-5">Loading articles...</div>
        ) : error ? (
          <div className="alert alert-danger">Error: {error}</div>
        ) : trendingArticles.length > 0 ? (
          <Row>
            {trendingArticles.map((art) => (
              <Col lg={4} md={6} sm={12} key={art._id} className="mb-4">
                <Card className="h-100 border-0 shadow-sm overflow-hidden">
                  <Card.Img
                    variant="top"
                    src={getImageUrl(art.featureImage)}
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Badge bg="light" text="dark" className="mb-2 border text-uppercase">
                      {art.category?.categoryName || "Uncategorized"}
                    </Badge>
                    <h4 className="mb-3 mt-1 fw-bold" style={{ fontSize: '1.25rem' }}>{art.title}</h4>
                    <p className="text-muted small">
                      Discover the latest insights on {art.title} and how it impacts the industry today.
                    </p>
                    <Link
                      to={`/article/${generateSlug(art.title)}`}
                      state={{
                        title: art.title,
                        image: getImageUrl(art.featureImage),
                        category: art.category?.categoryName || "Uncategorized",
                        content: art.content,
                      }}
                      className="btn btn-link p-0 text-decoration-none fw-bold text-accent">
                      Read Article →
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <div className="text-center py-5 text-muted border rounded bg-light mb-5">
            No trending articles found at the moment.
          </div>
        )}
     
        {/* Featured Articles Section */}
        <div className="d-flex justify-content-between align-items-center mb-4 mt-5">
          <h2 className="fw-bold">Featured Articles</h2>
          <div className="text-muted small">{featureArticles.length} Articles Found</div>
        </div>

        {featureArticles.length > 0 ? (
          <Row>
            {featureArticles.map((art) => (
              <Col lg={4} md={6} sm={12} key={art._id} className="mb-4">
                <Card className="h-100 border-0 shadow-sm overflow-hidden">
                  <Card.Img
                    variant="top"
                    src={getImageUrl(art.featureImage)}
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Badge bg="primary" className="mb-2 text-uppercase">
                      Featured
                    </Badge>
                    <h4 className="mb-3 mt-1 fw-bold" style={{ fontSize: '1.25rem' }}>{art.title}</h4>
                    <p className="text-muted small">
                      Our top pick: Explore the deep-dive analysis into {art.title}.
                    </p>
                    <Link
                      to={`/article/${generateSlug(art.title)}`}
                      state={{
                        title: art.title,
                        image: getImageUrl(art.featureImage),
                        category: art.category?.categoryName || "Uncategorized",
                        content: art.content,
                      }}
                      className="btn btn-link p-0 text-decoration-none fw-bold text-accent">
                      Read Article →
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <div className="text-center py-5 text-muted border rounded bg-light">
            No featured articles found at the moment.
          </div>
        )}
      </Container>

      {/* Responsive Bottom Ad Banner */}
      <section className="container p-3 pt-5">
        <div className="overflow-hidden shadow-sm rounded">
          <Image
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200"
            className="bottom-ad-banner"
            alt="Promotional Banner"
          />
        </div>
      </section>

      <Contact />
    </main>
  );
};

export default Home;