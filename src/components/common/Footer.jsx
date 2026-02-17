// // import { Container, Row, Col } from "react-bootstrap";
// // import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
// // import { FaXTwitter } from "react-icons/fa6"; // Latest X icon

// // const Footer = () => {
// //   return (
// //     <footer
// //       className="border-top py-5 mt-5"
// //       style={{ backgroundColor: "hsl(0, 0%, 91%)" }}>
// //       <Container>
// //         <Row className="gy-4">
// //           {/* Brand Section */}
// //           <Col lg={4}>
// //             <h3 className="fw-bold mb-3">
// //               Article<span style={{ color: "var(--accent-color)" }}>Flow</span>
// //             </h3>
// //             <p className="text-muted">
// //               High-quality articles on tech, lifestyle, and business. Join our
// //               community to stay updated.
// //             </p>
// //           </Col>

// //           {/* Quick Links */}
// //           <Col lg={2} md={4}>
// //             <h4 className="mb-3 fw-bold fs-5">Quick Links</h4>
// //             <ul className="list-unstyled">
// //               <li className="mb-2">
// //                 <a href="/" className="text-decoration-none text-muted">
// //                   Home
// //                 </a>
// //               </li>
// //               <li className="mb-2">
// //                 <a href="/about" className="text-decoration-none text-muted">
// //                   About Us
// //                 </a>
// //               </li>
// //               <li className="mb-2">
// //                 <a href="/contact" className="text-decoration-none text-muted">
// //                   Contact Us
// //                 </a>
// //               </li>
// //             </ul>
// //           </Col>

// //           {/* Follow Us - Now in Column Layout with Icons */}
// //           <Col lg={3} md={4}>
// //             <h4 className="mb-3 fw-bold fs-5">Follow Us</h4>
// //             <div className="d-flex flex-column gap-3">
// //               <a href="https://www.facebook.com/" className="text-muted text-decoration-none d-flex align-items-center gap-2">
// //                 <FaFacebookF size={18} /> <span>Facebook</span>
// //               </a>
// //               <a href="https://x.com/" className="text-muted text-decoration-none d-flex align-items-center gap-2">
// //                 <FaXTwitter size={18} /> <span>Twitter</span>
// //               </a>
// //               <a href="https://in.linkedin.com/" className="text-muted text-decoration-none d-flex align-items-center gap-2">
// //                 <FaLinkedinIn size={18} /> <span>LinkedIn</span>
// //               </a>
// //             </div>
// //           </Col>

// //           {/* Legal */}
// //           <Col lg={3} md={4}>
// //             <h4 className="mb-3 fw-bold fs-5">Legal</h4>
// //             <ul className="list-unstyled text-muted">
// //               <li className="mb-2 small">Privacy Policy</li>
// //               <li className="mb-2 small">Terms & Conditions</li>
// //             </ul>
// //           </Col>
// //         </Row>

// //         <hr className="my-4" style={{ opacity: "0.1" }} />

// //         <p className="text-center text-muted small mb-0">
// //           © 2026 ArticleFlow Media. All rights reserved.
// //         </p>
// //       </Container>
// //     </footer>
// //   );
// // };

// // export default Footer;

// // import { Container, Row, Col } from "react-bootstrap";
// // import {
// //   FaFacebookF,
// //   FaLinkedinIn,
// //   FaInstagram,
// //   FaYoutube,
// // } from "react-icons/fa";
// // import { FaXTwitter } from "react-icons/fa6";

// // const Footer = () => {
// //   return (
// //     <footer
// //       className="border-top py-5 mt-5"
// //       style={{ backgroundColor: "hsl(0, 0%, 94%)" }}
// //     >
// //       <style>{`
// //         .social-circle {
// //           width: 35px;
// //           height: 35px;
// //           background-color: #e0e0e0; /* Clean gray color */
// //           border-radius: 50%;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           color: #333;
// //           transition: all 0.3s ease;
// //           text-decoration: none;
// //         }
// //         .social-circle:hover {
// //           background-color: #d4af37; /* Shifts to your accent yellow on hover */
// //           color: #fff;
// //           transform: translateY(-3px);
// //         }
// //         .footer-heading {
// //           font-weight: 700;
// //           margin-bottom: 1.5rem;
// //           font-size: 1rem;
// //           color: #212529;
// //         }
// //       `}</style>

// //       <Container>
// //         <Row className="gy-4 text-center text-md-start">
// //           {/* Brand Section */}
// //           <Col lg={4} md={12} className="mb-4 mb-lg-0">
// //             <h3 className="fw-bold mb-3">
// //               Article<span style={{ color: "#d4af37" }}>Flow</span>
// //             </h3>
// //             <p
// //               className="text-muted mx-auto mx-md-0"
// //               style={{ maxWidth: "300px" }}
// //             >
// //               Your premium destination for high-quality journalism and deep-dive
// //               technical insights.
// //             </p>
// //           </Col>

// //           {/* Links Section - All headers now align on the same top line */}
// //           <Col lg={2} xs={6} md={3}>
// //             <h5 className="footer-heading">Explore</h5>
// //             <ul className="list-unstyled">
// //               <li className="mb-2">
// //                 <a href="/" className="text-decoration-none text-muted small">
// //                   Home
// //                 </a>
// //               </li>
// //               <li className="mb-2">
// //                 <a
// //                   href="/about"
// //                   className="text-decoration-none text-muted small"
// //                 >
// //                   About Us
// //                 </a>
// //               </li>
// //               <li className="mb-2">
// //                 <a
// //                   href="/contact"
// //                   className="text-decoration-none text-muted small"
// //                 >
// //                   Contact
// //                 </a>
// //               </li>
// //             </ul>
// //           </Col>

// //           <Col lg={3} xs={6} md={5}>
// //             <h5 className="footer-heading">Follow Us</h5>
// //             <div className="d-flex gap-2 justify-content-center justify-content-md-start">
// //               <a href="#" className="social-circle">
// //                 <FaFacebookF size={14} />
// //               </a>
// //               <a href="#" className="social-circle">
// //                 <FaXTwitter size={14} />
// //               </a>
// //               <a href="#" className="social-circle">
// //                 <FaLinkedinIn size={14} />
// //               </a>
// //             </div>
// //           </Col>

// //           <Col lg={3} xs={12} md={4}>
// //             <h5 className="footer-heading">Legal</h5>
// //             <ul className="list-unstyled text-muted small">
// //               <li className="mb-2">
// //                 <a
// //                   href="/privacypolicy"
// //                   className="text-decoration-none text-muted small"
// //                 >
// //                   Privacy Policy
// //                 </a>
// //               </li>
// //               <li className="mb-2">
// //                 <a
// //                   href="/termsconditions"
// //                   className="text-decoration-none text-muted small"
// //                 >
// //                   Terms & Conditions
// //                 </a>
// //               </li>
// //             </ul>
// //           </Col>
// //         </Row>

// //         <hr className="my-4" style={{ opacity: "0.08" }} />

// //         <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
// //           <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>
// //             © 2026 ArticleFlow Media.
// //           </p>
// //           <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>
// //             All Rights Reserved.
// //           </p>
// //         </div>
// //       </Container>
// //     </footer>
// //   );
// // };

// // export default Footer;

// import { Container, Row, Col } from "react-bootstrap";
// import { Link } from "react-router-dom"; // नेविगेशन फिक्स करने के लिए जरूरी
// import {
//   FaFacebookF,
//   FaLinkedinIn,
//   FaInstagram,
//   FaYoutube,
// } from "react-icons/fa";
// import Logo from "../../assets/logo.png";

// import { FaXTwitter } from "react-icons/fa6";

// const Footer = () => {
//   return (
//     <footer
//       className="border-top py-5 mt-5"
//       style={{ backgroundColor: "hsl(0, 0%, 94%)" }}>
//       <style>{`
//         .social-circle {
//           width: 35px;
//           height: 35px;
//           background-color: #e0e0e0; /* Clean gray color */
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: #333;
//           transition: all 0.3s ease;
//           text-decoration: none;
//         }
//         .social-circle:hover {
//           background-color: #d4af37; /* Shifts to your accent yellow on hover */
//           color: #fff;
//           transform: translateY(-3px);
//         }
//         .footer-heading {
//           font-weight: 700;
//           margin-bottom: 1.5rem;
//           font-size: 1rem;
//           color: #212529;
//         }
//       `}</style>

//       <Container>
//         <Row className="gy-4 text-center text-md-start">
//           {/* Brand Section */}
//           <Col lg={4} md={12} className="mb-4 mb-lg-0">

//                        <img src={Logo} alt="Logo" className="navbar-logo" />
//             <p
//               className="text-muted mx-auto mx-md-0"
//               style={{ maxWidth: "300px" }}>
//               Your premium destination for high-quality journalism and deep-dive
//               technical insights.
//             </p>
//           </Col>

//           {/* Links Section */}
//           <Col lg={2} xs={6} md={3}>
//             <h5 className="footer-heading">Explore</h5>
//             <ul className="list-unstyled">
//               <li className="mb-2">
//                 <Link to="/" className="text-decoration-none text-muted small">
//                   Home
//                 </Link>
//               </li>
//               <li className="mb-2">
//                 <Link
//                   to="/about"
//                   className="text-decoration-none text-muted small">
//                   About Us
//                 </Link>
//               </li>
//               <li className="mb-2">
//                 <Link
//                   to="/contact"
//                   className="text-decoration-none text-muted small">
//                   Contact
//                 </Link>
//               </li>
//             </ul>
//           </Col>

//           <Col lg={3} xs={6} md={5}>
//             <h5 className="footer-heading">Follow Us</h5>
//             <div className="d-flex gap-2 justify-content-center justify-content-md-start">
//               <a href="#" className="social-circle">
//                 <FaFacebookF size={14} />
//               </a>
//               <a href="#" className="social-circle">
//                 <FaXTwitter size={14} />
//               </a>
//               <a href="#" className="social-circle">
//                 <FaLinkedinIn size={14} />
//               </a>
//             </div>
//           </Col>

//           <Col lg={3} xs={12} md={4}>
//             <h5 className="footer-heading">Legal</h5>
//             <ul className="list-unstyled text-muted small">
//               <li className="mb-2">
//                 <Link
//                   to="/privacypolicy"
//                   className="text-decoration-none text-muted small">
//                   Privacy Policy
//                 </Link>
//               </li>
//               <li className="mb-2">
//                 <Link
//                   to="/termsconditions"
//                   className="text-decoration-none text-muted small">
//                   Terms & Conditions
//                 </Link>
//               </li>
//             </ul>
//           </Col>
//         </Row>

//         <hr className="my-4" style={{ opacity: "0.08" }} />

//         <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
//           <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>
//             © 2026 ArticleFlow Media.
//           </p>
//           <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>
//             All Rights Reserved.
//           </p>
//         </div>
//       </Container>
//     </footer>
//   );
// };

// export default Footer;

import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer
      className="border-top py-5 mt-5"
      style={{ backgroundColor: "hsl(0, 0%, 94%)" }}>
      <style>{`
        /* Original Colors and UI preserved exactly */
        .social-circle {
          width: 35px;
          height: 35px;
          background-color: #e0e0e0; 
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #333;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        .social-circle:hover {
          background-color: #d4af37; 
          color: #fff;
          transform: translateY(-3px);
        }
        .footer-heading {
          font-weight: 700;
          margin-bottom: 1.5rem;
          font-size: 1rem;
          color: #212529;
        }
      `}</style>

      <Container>
        {/* text-center for mobile, text-md-start for tablet and desktop */}
        <Row className="gy-5 text-center text-md-start">
          {/* Brand Section: Full width on mobile/tablet, 4 columns on desktop */}
          <Col lg={4} md={12} xs={12}>
            <div className="d-flex flex-column align-items-center align-items-md-start">
              <img
                src={Logo}
                alt="Logo"
                style={{ height: "60px", width: "auto" }}
                className="mb-3"
              />
              <p
                className="text-muted small mb-0"
                style={{ maxWidth: "300px" }}>
                Your premium destination for high-quality journalism and
                deep-dive technical insights.
              </p>
            </div>
          </Col>

          {/* Explore Section: 2 columns in one row on mobile (xs=6) */}
          <Col lg={2} md={4} xs={6}>
            <h5 className="footer-heading">Explore</h5>
            <ul className="list-unstyled mb-0">
              <li className="mb-2">
                <Link to="/" className="text-decoration-none text-muted small">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/about"
                  className="text-decoration-none text-muted small">
                  About Us
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/contact"
                  className="text-decoration-none text-muted small">
                  Contact
                </Link>
              </li>
            </ul>
          </Col>

          {/* Follow Us Section: 2 columns in one row on mobile (xs=6) */}
          <Col lg={3} md={4} xs={6}>
            <h5 className="footer-heading">Follow Us</h5>
            <div className="d-flex gap-2 justify-content-center justify-content-md-start">
              <a href="#" className="social-circle">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="social-circle">
                <FaXTwitter size={14} />
              </a>
              <a href="#" className="social-circle">
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </Col>

          {/* Legal Section: Full width on mobile for better alignment */}
          <Col lg={3} md={4} xs={12}>
            <h5 className="footer-heading">Legal</h5>
            <ul className="list-unstyled mb-0">
              <li className="mb-2">
                <Link
                  to="/privacypolicy"
                  className="text-decoration-none text-muted small">
                  Privacy Policy
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/termsconditions"
                  className="text-decoration-none text-muted small">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </Col>
        </Row>

        <hr className="my-4" style={{ opacity: "0.08" }} />

        {/* Responsive bottom bar: stacks on mobile, side-by-side on tablet+ */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>
            © 2026 ArticleFlow Media.
          </p>
          <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>
            All Rights Reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;