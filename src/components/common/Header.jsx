// // import {
// //   Navbar,
// //   Nav,
// //   Container,
// //   Button,
// //   Form,
// //   InputGroup,
// // } from "react-bootstrap";
// // import { Link, NavLink } from "react-router-dom";
// // import { CiSearch } from "react-icons/ci";
// // import { useState } from "react";
// // import { useAuth } from "../../context/AuthContext";
// // import LogoutModal from "./LogoutModal";
// // import CategoryMegaMenu from "./CategoryMegaMenu";
// // import Logo from "../../assets/logo.png";

// // const Header = () => {
// //   const { isAuthenticated, user } = useAuth();

// //   const [showLogoutModal, setShowLogoutModal] = useState(false);
// //   const [showMegaMenu, setShowMegaMenu] = useState(false);
// //   const [expanded, setExpanded] = useState(false);

// //   return (
// //     <>
// //       <style>{`
// //         .nav-custom-link {
// //           position: relative;
// //           color: #333 !important;
// //           text-decoration: none;
// //           transition: color 0.3s ease;
// //           display: flex;
// //           align-items: center;
// //           height: 100%;
// //         }

// //         .nav-custom-link::after {
// //           content: "";
// //           position: absolute;
// //           width: 0;
// //           height: 2px;
// //           bottom: 10px;
// //           left: 50%;
// //           background-color: #d4af37;
// //           transition: all 0.3s ease;
// //           transform: translateX(-50%);
// //         }

// //         .nav-custom-link.active::after,
// //         .nav-custom-link:hover::after {
// //           width: 60%;
// //         }

// //         .desktop-grid {
// //           display: grid;
// //           grid-template-columns: 1fr auto 1fr;
// //           width: 100%;
// //           align-items: center;
// //         }

// //         .navbar-logo {
// //           height: 60px;
// //           width: auto;
// //           object-fit: contain;
// //         }
// //       `}</style>

// //       <Navbar
// //         bg="white"
// //         expand="lg"
// //         sticky="top"
// //         expanded={expanded}
// //         onToggle={(val) => setExpanded(val)}
// //         className="shadow-sm py-0 px-0"
// //         style={{ minHeight: "80px" }}
// //       >
// //         <Container fluid className="px-lg-5">
// //           {/* Mobile Logo */}
// //           <Navbar.Brand
// //             as={Link}
// //             to="/"
// //             className="d-lg-none"
// //             onClick={() => setExpanded(false)}
// //           >
// //             <img src={Logo} alt="Logo" className="navbar-logo" />
// //           </Navbar.Brand>

// //           <Navbar.Toggle aria-controls="basic-navbar-nav" />

// //           <Navbar.Collapse id="basic-navbar-nav">
// //             <div className="desktop-grid w-100">
// //               {/* Desktop Logo */}
// //               <div className="d-none d-lg-block">
// //                 <Navbar.Brand
// //                   as={Link}
// //                   to="/"
// //                   className="m-0 p-0"
// //                   onClick={() => setExpanded(false)}
// //                 >
// //                   <img src={Logo} alt="Logo" className="navbar-logo" />
// //                 </Navbar.Brand>
// //               </div>

// //               {/* Center Links */}
// //               <Nav className="mx-auto" style={{ height: "80px" }}>
// //                 <Nav.Link
// //                   as={NavLink}
// //                   to="/"
// //                   end
// //                   onClick={() => setExpanded(false)}
// //                   className="nav-custom-link px-3 fw-semibold"
// //                 >
// //                   Home
// //                 </Nav.Link>

// //                 <Nav.Link
// //                   as={NavLink}
// //                   to="/about"
// //                   onClick={() => setExpanded(false)}
// //                   className="nav-custom-link px-3 fw-semibold"
// //                 >
// //                   About Us
// //                 </Nav.Link>

// //                 {/* Articles Mega Menu */}
// //                 <div
// //                   className="position-relative h-100 d-flex align-items-center"
// //                   onMouseEnter={() => setShowMegaMenu(true)}
// //                   onMouseLeave={() => setShowMegaMenu(false)}
// //                 >
// //                   <div
// //                     className="nav-custom-link px-3 fw-semibold"
// //                     style={{ cursor: "pointer" }}
// //                   >
// //                     Articles ▾
// //                   </div>

// //                   {showMegaMenu && (
// //                     <CategoryMegaMenu
// //                       setVisible={setShowMegaMenu}
// //                       closeNavbar={() => setExpanded(false)} // 👈 close on category click
// //                     />
// //                   )}
// //                 </div>

// //                 <Nav.Link
// //                   as={NavLink}
// //                   to="/contact"
// //                   onClick={() => setExpanded(false)}
// //                   className="nav-custom-link px-3 fw-semibold"
// //                 >
// //                   Contact Us
// //                 </Nav.Link>
// //               </Nav>

// //               {/* Right Section */}
// //               <div className="d-flex align-items-center justify-content-lg-end py-3 py-lg-0">
// //                 <Form className="d-none d-lg-block me-3">
// //                   <InputGroup
// //                     className="bg-light rounded-pill border overflow-hidden px-2"
// //                     style={{ width: "180px" }}
// //                   >
// //                     <Form.Control
// //                       placeholder="Search..."
// //                       className="bg-transparent border-0 small py-1 shadow-none"
// //                     />
// //                     <Button
// //                       variant="link"
// //                       className="text-dark p-0 d-flex align-items-center"
// //                     >
// //                       <CiSearch size={18} />
// //                     </Button>
// //                   </InputGroup>
// //                 </Form>

// //                 {isAuthenticated ? (
// //                   <div className="d-flex align-items-center gap-2">
// //                     <span className="small fw-bold d-none d-xl-inline">
// //                       {user?.fullName}
// //                     </span>
// //                     <Button
// //                       variant="danger"
// //                       className="rounded-pill px-4 btn-sm fw-bold"
// //                       onClick={() => setShowLogoutModal(true)}
// //                     >
// //                       Logout
// //                     </Button>
// //                   </div>
// //                 ) : (
// //                   <Button
// //                     as={Link}
// //                     to="/login"
// //                     variant="dark"
// //                     className="rounded-pill px-4 btn-sm fw-bold"
// //                     onClick={() => setExpanded(false)}
// //                   >
// //                     Login
// //                   </Button>
// //                 )}
// //               </div>
// //             </div>
// //           </Navbar.Collapse>
// //         </Container>
// //       </Navbar>

// //       <LogoutModal
// //         show={showLogoutModal}
// //         handleClose={() => setShowLogoutModal(false)}
// //       />
// //     </>
// //   );
// // };

// // export default Header;

// import {
//   Navbar,
//   Nav,
//   Container,
//   Button,
//   Form,
//   InputGroup,
//   ListGroup,
//   Spinner,
// } from "react-bootstrap";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { CiSearch } from "react-icons/ci";
// import { useState, useEffect, useRef } from "react";
// import { useAuth } from "../../context/AuthContext";
// import LogoutModal from "./LogoutModal";
// import CategoryMegaMenu from "./CategoryMegaMenu";
// import Logo from "../../assets/logo.png";
// import { API_ENDPOINTS, apiCall } from "../../config/api";

// const Header = () => {
//   const { isAuthenticated, user } = useAuth();
//   const navigate = useNavigate();
//   const [showLogoutModal, setShowLogoutModal] = useState(false);
//   const [showMegaMenu, setShowMegaMenu] = useState(false);
//   const [expanded, setExpanded] = useState(false);

//   // Search States
//   const [searchQuery, setSearchQuery] = useState("");
//   const [results, setResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [showResults, setShowResults] = useState(false);
//   const searchRef = useRef(null);

//   // Close search results when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (searchRef.current && !searchRef.current.contains(event.target)) {
//         setShowResults(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSearch = async (e) => {
//     const query = e.target.value;
//     setSearchQuery(query);

//     if (query.length < 2) {
//       setResults([]);
//       setShowResults(false);
//       return;
//     }

//     setIsSearching(true);
//     setShowResults(true);

//     try {
//       const [artRes, catRes, subRes] = await Promise.all([
//         apiCall(API_ENDPOINTS.ARTICLE.GET_ALL),
//         apiCall(API_ENDPOINTS.CATEGORY.GET_ALL),
//         apiCall(API_ENDPOINTS.SUBCATEGORY.GET_ALL),
//       ]);

//       const articles = (artRes?.articles || artRes?.data || [])
//         .filter((a) => a.title.toLowerCase().includes(query.toLowerCase()))
//         .map((item) => ({ ...item, type: "Article", display: item.title }));

//       const categories = (catRes?.categories || catRes?.data || [])
//         .filter((c) =>
//           c.categoryName.toLowerCase().includes(query.toLowerCase()),
//         )
//         .map((item) => ({
//           ...item,
//           type: "Category",
//           display: item.categoryName,
//         }));

//       const subCategories = (subRes?.subCategories || subRes?.data || [])
//         .filter((s) =>
//           s.subCategoryName.toLowerCase().includes(query.toLowerCase()),
//         )
//         .map((item) => ({
//           ...item,
//           type: "Subcategory",
//           display: item.subCategoryName,
//         }));

//       setResults([...articles, ...categories, ...subCategories].slice(0, 10));
//     } catch (err) {
//       console.error("Search failed", err);
//     } finally {
//       setIsSearching(false);
//     }
//   };

//   const handleResultClick = (item) => {
//     setSearchQuery("");
//     setShowResults(false);
//     setExpanded(false);

//     if (item.type === "Article") {
//       navigate(`/article/${item._id}`, { state: item });
//     } else if (item.type === "Category") {
//       navigate("/filtered-articles", {
//         state: {
//           type: "category",
//           value: item.categoryName,
//           title: item.categoryName,
//           id: item._id,
//         },
//       });
//     } else {
//       navigate("/filtered-articles", {
//         state: {
//           type: "subcategory",
//           value: item.subCategoryName,
//           title: item.subCategoryName,
//           id: item._id,
//         },
//       });
//     }
//   };

//   return (
//     <>
//       <style>{`
//         .nav-custom-link { position: relative; color: #333 !important; text-decoration: none; transition: color 0.3s ease; display: flex; align-items: center; height: 100%; }
//         .nav-custom-link::after { content: ""; position: absolute; width: 0; height: 2px; bottom: 10px; left: 50%; background-color: #d4af37; transition: all 0.3s ease; transform: translateX(-50%); }
//         .nav-custom-link.active::after, .nav-custom-link:hover::after { width: 60%; }
//         .desktop-grid { display: grid; grid-template-columns: 1fr auto 1fr; width: 100%; align-items: center; }
//         .navbar-logo { height: 60px; width: auto; object-fit: contain; }

//         /* Search Result Styling */
//         .search-results-dropdown {
//           position: absolute; top: 100%; left: 0; right: 0; background: white;
//           z-index: 1050; border: 1px solid #ddd; border-radius: 8px;
//           max-height: 300px; overflow-y: auto; box-shadow: 0 4px 12px rgba(0,0,0,0.1);
//         }
//         .result-item { cursor: pointer; padding: 10px 15px; border-bottom: 1px solid #f1f1f1; }
//         .result-item:hover { background-color: #f8f9fa; }
//         .result-type { font-size: 0.7rem; text-transform: uppercase; color: #d4af37; font-weight: bold; }
//       `}</style>

//       <Navbar
//         bg="white"
//         expand="lg"
//         sticky="top"
//         expanded={expanded}
//         onToggle={(val) => setExpanded(val)}
//         className="shadow-sm py-0 px-0"
//         style={{ minHeight: "80px" }}>
//         <Container fluid className="px-lg-5">
//           <Navbar.Brand
//             as={Link}
//             to="/"
//             className="d-lg-none"
//             onClick={() => setExpanded(false)}>
//             <img src={Logo} alt="Logo" className="navbar-logo" />
//           </Navbar.Brand>

//           <Navbar.Toggle aria-controls="basic-navbar-nav" />

//           <Navbar.Collapse id="basic-navbar-nav">
//             <div className="desktop-grid w-100">
//               <div className="d-none d-lg-block">
//                 <Navbar.Brand
//                   as={Link}
//                   to="/"
//                   className="m-0 p-0"
//                   onClick={() => setExpanded(false)}>
//                   <img src={Logo} alt="Logo" className="navbar-logo" />
//                 </Navbar.Brand>
//               </div>

//               <Nav className="mx-auto" style={{ height: "80px" }}>
//                 <Nav.Link
//                   as={NavLink}
//                   to="/"
//                   end
//                   className="nav-custom-link px-3 fw-semibold">
//                   Home
//                 </Nav.Link>
//                 <Nav.Link
//                   as={NavLink}
//                   to="/about"
//                   className="nav-custom-link px-3 fw-semibold">
//                   About Us
//                 </Nav.Link>

//                 <div
//                   className="position-relative h-100 d-flex align-items-center"
//                   onMouseEnter={() => setShowMegaMenu(true)}
//                   onMouseLeave={() => setShowMegaMenu(false)}>
//                   <div
//                     className="nav-custom-link px-3 fw-semibold"
//                     style={{ cursor: "pointer" }}>
//                     Articles ▾
//                   </div>
//                   {showMegaMenu && (
//                     <CategoryMegaMenu
//                       setVisible={setShowMegaMenu}
//                       closeNavbar={() => setExpanded(false)}
//                     />
//                   )}
//                 </div>

//                 <Nav.Link
//                   as={NavLink}
//                   to="/contact"
//                   className="nav-custom-link px-3 fw-semibold">
//                   Contact Us
//                 </Nav.Link>
//               </Nav>

//               <div className="d-flex align-items-center justify-content-lg-end py-3 py-lg-0">
//                 {/* Search Bar with Results */}
//                 <div
//                   className="position-relative me-3 d-none d-lg-block"
//                   ref={searchRef}>
//                   <InputGroup
//                     className="bg-light rounded-pill border overflow-hidden px-2"
//                     style={{ width: "220px" }}>
//                     <Form.Control
//                       placeholder="Search articles..."
//                       className="bg-transparent border-0 small py-1 shadow-none"
//                       value={searchQuery}
//                       onChange={handleSearch}
//                     />
//                     <Button
//                       variant="link"
//                       className="text-dark p-0 d-flex align-items-center">
//                       {isSearching ? (
//                         <Spinner animation="border" size="sm" />
//                       ) : (
//                         <CiSearch size={18} />
//                       )}
//                     </Button>
//                   </InputGroup>

//                   {showResults && results.length > 0 && (
//                     <div className="search-results-dropdown">
//                       {results.map((res, idx) => (
//                         <div
//                           key={idx}
//                           className="result-item"
//                           onClick={() => handleResultClick(res)}>
//                           <div className="result-type">{res.type}</div>
//                           <div className="small fw-bold">{res.display}</div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 {isAuthenticated ? (
//                   <div className="d-flex align-items-center gap-2">
//                     <span className="small fw-bold d-none d-xl-inline">
//                       {user?.fullName}
//                     </span>
//                     <Button
//                       variant="danger"
//                       className="rounded-pill px-4 btn-sm fw-bold"
//                       onClick={() => setShowLogoutModal(true)}>
//                       Logout
//                     </Button>
//                   </div>
//                 ) : (
//                   <Button
//                     as={Link}
//                     to="/login"
//                     variant="dark"
//                     className="rounded-pill px-4 btn-sm fw-bold">
//                     Login
//                   </Button>
//                 )}
//               </div>
//             </div>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>

//       <LogoutModal
//         show={showLogoutModal}
//         handleClose={() => setShowLogoutModal(false)}
//       />
//     </>
//   );
// };

// export default Header;

import {
  Navbar,
  Nav,
  Container,
  Button,
  Form,
  InputGroup,
  Spinner,
} from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import LogoutModal from "./LogoutModal";
import CategoryMegaMenu from "./CategoryMegaMenu";
import Logo from "../../assets/logo.png";
import { API_ENDPOINTS, apiCall } from "../../config/api";

const Header = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length < 2) {
      setResults([]);
      setShowResults(false);
      return;
    }
    setIsSearching(true);
    setShowResults(true);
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
      setResults([...articles, ...categories, ...subCategories].slice(0, 10));
    } catch (err) {
      console.error("Search failed", err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleResultClick = (item) => {
    setSearchQuery("");
    setShowResults(false);
    setExpanded(false);
    if (item.type === "Article") {
      navigate(`/article/${item._id}`, { state: item });
    } else if (item.type === "Category") {
      navigate("/filtered-articles", {
        state: {
          type: "category",
          value: item.categoryName,
          title: item.categoryName,
          id: item._id,
        },
      });
    } else {
      navigate("/filtered-articles", {
        state: {
          type: "subcategory",
          value: item.subCategoryName,
          title: item.subCategoryName,
          id: item._id,
        },
      });
    }
  };

  return (
    <>
      <style>{`
        .nav-custom-link { 
          position: relative; 
          color: #333 !important; 
          text-decoration: none; 
          transition: color 0.3s ease; 
          display: inline-flex; 
          align-items: center;
          padding: 0.5rem 0;
          font-weight: 600;
        }
        .nav-custom-link::after { 
          content: ""; 
          position: absolute; 
          width: 0; 
          height: 2px; 
          bottom: 0; 
          left: 0; 
          background-color: #d4af37; 
          transition: all 0.3s ease; 
        }
        {/* .nav-custom-link.active::after, .nav-custom-link:hover::after { 
          width: 100%; 
        }
         */}
        @media (min-width: 992px) {
          .desktop-grid { display: grid; grid-template-columns: 1fr auto 1fr; width: 100%; align-items: center; }
          .nav-wrapper { height: 80px; display: flex; align-items: center; padding: 0 15px; }
          
          /* Professional Mega Menu Desktop */
          .mega-menu-wrapper {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            width: 90vw;
            z-index: 1050;
          }
          /* Systematic Grid: 6 items per row */
          .mega-menu-wrapper .row { display: flex; flex-wrap: wrap; margin: 0 -10px; }
          .mega-menu-wrapper .row > div { flex: 0 0 16.66%; max-width: 16.66%; padding: 10px; }
        }

        @media (max-width: 991px) {
          .nav-wrapper { padding: 5px 15px; }
          .mega-menu-wrapper { 
            position: relative; 
            width: 100%; 
            background: #fff;
            padding: 10px;
            border-left: 2px solid #d4af37;
            margin-top: 5px;
          }
          /* Systematic Grid Mobile: 2 items per row */
          .mega-menu-wrapper .row { display: flex; flex-wrap: wrap; margin: 0; }
          .mega-menu-wrapper .row > div { flex: 0 0 50%; max-width: 50%; padding: 5px; }
        }

        .navbar-logo { height: 60px; width: auto; object-fit: contain; }
        .search-results-dropdown {
          position: absolute; top: 100%; left: 0; right: 0; background: white; 
          z-index: 1050; border: 1px solid #ddd; border-radius: 8px; 
          max-height: 300px; overflow-y: auto; box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
      `}</style>

      <Navbar
        bg="white"
        expand="lg"
        sticky="top"
        expanded={expanded}
        onToggle={(val) => setExpanded(val)}
        className="shadow-sm p-0">
        <Container fluid className="px-lg-5">
          <Navbar.Brand
            as={Link}
            to="/"
            className="d-lg-none"
            onClick={() => setExpanded(false)}>
            <img src={Logo} alt="Logo" className="navbar-logo" />
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">
            <div className="desktop-grid">
              <div className="d-none d-lg-block">
                <Navbar.Brand
                  as={Link}
                  to="/"
                  onClick={() => setExpanded(false)}>
                  <img src={Logo} alt="Logo" className="navbar-logo" />
                </Navbar.Brand>
              </div>

              <Nav className="mx-auto">
                <div className="nav-wrapper">
                  <Nav.Link
                    as={NavLink}
                    to="/"
                    end
                    className="nav-custom-link"
                    onClick={() => setExpanded(false)}>
                    Home
                  </Nav.Link>
                </div>
                <div className="nav-wrapper">
                  <Nav.Link
                    as={NavLink}
                    to="/about"
                    className="nav-custom-link"
                    onClick={() => setExpanded(false)}>
                    About Us
                  </Nav.Link>
                </div>

                {/* Articles Mega Menu */}
                <div
                  className="nav-wrapper position-relative"
                  onMouseEnter={() =>
                    window.innerWidth > 991 && setShowMegaMenu(true)
                  }
                  onMouseLeave={() =>
                    window.innerWidth > 991 && setShowMegaMenu(false)
                  }>
                  <div
                    className="nav-custom-link"
                    style={{ cursor: "pointer" }}
                    onClick={() =>
                      window.innerWidth <= 991 && setShowMegaMenu(!showMegaMenu)
                    }>
                    Articles{" "}
                    <span className="ms-1" style={{ fontSize: "10px" }}>
                      {showMegaMenu ? "▲" : "▼"}
                    </span>
                  </div>

                  {showMegaMenu && (
                    <div className="mega-menu-wrapper">
                      <CategoryMegaMenu
                        setVisible={setShowMegaMenu}
                        closeNavbar={() => {
                          setExpanded(false);
                          setShowMegaMenu(false);
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="nav-wrapper">
                  <Nav.Link
                    as={NavLink}
                    to="/contact"
                    className="nav-custom-link"
                    onClick={() => setExpanded(false)}>
                    Contact Us
                  </Nav.Link>
                </div>
              </Nav>

              <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-lg-end gap-3 py-3 py-lg-0 px-3 px-lg-0">
                <div
                  className="position-relative w-100 w-lg-auto"
                  ref={searchRef}>
                  <InputGroup
                    className="bg-light rounded-pill border overflow-hidden px-2"
                    style={{ width: "220px" }}>
                    <Form.Control
                      placeholder="Search..."
                      className="bg-transparent border-0 small py-1 shadow-none"
                      value={searchQuery}
                      onChange={handleSearch}
                    />
                    <Button
                      variant="link"
                      className="text-dark p-0 d-flex align-items-center">
                      {isSearching ? (
                        <Spinner animation="border" size="sm" />
                      ) : (
                        <CiSearch size={18} />
                      )}
                    </Button>
                  </InputGroup>
                  {showResults && results.length > 0 && (
                    <div className="search-results-dropdown">
                      {results.map((res, idx) => (
                        <div
                          key={idx}
                          className="p-2 border-bottom"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleResultClick(res)}>
                          <div
                            className="text-warning fw-bold"
                            style={{ fontSize: "10px" }}>
                            {res.type}
                          </div>
                          <div className="small fw-bold">{res.display}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {isAuthenticated ? (
                  <Button
                    variant="danger"
                    className="rounded-pill px-4 btn-sm fw-bold"
                    onClick={() => setShowLogoutModal(true)}>
                    Logout
                  </Button>
                ) : (
                  <Button
                    as={Link}
                    to="/login"
                    variant="dark"
                    className="rounded-pill px-4 btn-sm fw-bold"
                    onClick={() => setExpanded(false)}>
                    Login
                  </Button>
                )}
              </div>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <LogoutModal
        show={showLogoutModal}
        handleClose={() => setShowLogoutModal(false)}
      />
    </>
  );
};

export default Header;