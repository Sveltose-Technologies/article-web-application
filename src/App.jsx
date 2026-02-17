// // import "bootstrap/dist/css/bootstrap.min.css";
// // import "./index.css";
// // import {Routes, Route } from "react-router-dom";

// // // Layout
// // import MainLayout from "./components/Layout/MainLayout";
// // // Auth
// // import { AuthProvider } from "./context/AuthContext";

// // // Pages
// // import Home from "./pages/Home";
// // import About from "./pages/About";
// // import Contact from "./pages/Contact";
// // import Membership from "./pages/Membership";
// // import Login from "./pages/Login";
// // import ForgotPassword from "./pages/ForgotPassword";
// // import Videos from "./pages/Videos";
// // import ArticleDetail from "./pages/ArticleDetail";
// // import ArticlePage from "./pages/Articles";
// // import TermsConditions from "./pages/TermsConditions";
// // import PrivacyPolicy from "./pages/PrivacyPolicy";

// // function App() {
// //   return (
// //     <AuthProvider>
// //       <Router>
// //         <div className="App">
// //           <Routes>
// //             <Route path="/" element={<MainLayout />}>
// //               <Route index element={<Home />} />
// //               <Route path="about" element={<About />} />
// //               <Route path="contact" element={<Contact />} />
// //               <Route path="termsconditions" element={<TermsConditions />} />
// //               <Route path="privacypolicy" element={<PrivacyPolicy />} />
// //               <Route path="membership" element={<Membership />} />
// //               <Route path="login" element={<Login />} />
// //               <Route path="forgot-password" element={<ForgotPassword />} />
// //               <Route path="videos" element={<Videos />} />
// //               <Route path="article/:slug" element={<ArticleDetail />} />

// //               {/* IMPORTANT */}
// //               <Route path="articles" element={<ArticlePage />} />
// //               <Route path="articles/:categoryId" element={<ArticlePage />} />
// //               <Route path="articles" element={<ArticlePage />} />
// //               <Route path="articles/:categoryId" element={<ArticlePage />} />
// //               <Route
// //                 path="category/:categoryId/:subtopic"
// //                 element={<ArticleDetail />}
// //               />
// //             </Route>
// //           </Routes>
// //         </div>
// //       </Router>
// //     </AuthProvider>
// //   );
// // }

// // export default App;
// // // import "bootstrap/dist/css/bootstrap.min.css";
// // // import "./index.css";
// // // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // // // Layout
// // // import MainLayout from "./components/Layout/MainLayout";
// // // // Auth
// // // import { AuthProvider } from "./context/AuthContext";

// // // // Pages
// // // import Home from "./pages/Home";
// // // import About from "./pages/About";
// // // import Contact from "./pages/Contact";
// // // import Membership from "./pages/Membership";
// // // import Login from "./pages/Login";
// // // import ForgotPassword from "./pages/ForgotPassword";
// // // import Videos from "./pages/Videos";
// // // import ArticleDetail from "./pages/ArticleDetail";
// // // import Articles from "./pages/Articles";

// // // function App() {
// // //   return (
// // //     <AuthProvider>
// // //       <Router>
// // //         <div className="App">
// // //         <Routes>
// // //           <Route path="/" element={<MainLayout />}>
// // //             <Route index element={<Home />} />
// // //             <Route path="about" element={<About />} />
// // //             <Route path="contact" element={<Contact />} />
// // //             <Route path="membership" element={<Membership />} />
// // //             <Route path="login" element={<Login />} />
// // //             <Route path="forgot-password" element={<ForgotPassword />} />
// // //             <Route path="videos" element={<Videos />} />
// // //             <Route path="article/:slug" element={<ArticleDetail />} />{" "}
// // //             <Route path="articles" element={<Articles />} />
// // //           </Route>
// // //         </Routes>
// // //       </div>
// // //       </Router>
// // //     </AuthProvider>
// // //   );
// // // }

// // // export default App;

// import "bootstrap/dist/css/bootstrap.min.css";
// import "./index.css";
// import { Routes, Route } from "react-router-dom";

// // Layout
// import MainLayout from "./components/Layout/MainLayout";
// // Auth
// import { AuthProvider } from "./context/AuthContext";

// // Pages
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
// import Membership from "./pages/Membership";
// import Login from "./pages/Login";
// import ForgotPassword from "./pages/ForgotPassword";
// import Videos from "./pages/Videos";
// import ArticleDetail from "./pages/ArticleDetail";
// import ArticlePage from "./pages/Articles";
// import TermsConditions from "./pages/TermsConditions";
// import PrivacyPolicy from "./pages/PrivacyPolicy";

// function App() {
//   return (
//     <AuthProvider>
//       <div className="App">
//         <Routes>
//           <Route path="/" element={<MainLayout />}>
//             <Route index element={<Home />} />
//             <Route path="about" element={<About />} />
//             <Route path="contact" element={<Contact />} />
//             <Route path="termsconditions" element={<TermsConditions />} />
//             <Route path="privacypolicy" element={<PrivacyPolicy />} />
//             <Route path="membership" element={<Membership />} />
//             <Route path="login" element={<Login />} />
//             <Route path="forgot-password" element={<ForgotPassword />} />
//             <Route path="videos" element={<Videos />} />
//             <Route path="article/:slug" element={<ArticleDetail />} />
//             <Route path="articles" element={<ArticlePage />} />
//             <Route path="articles/:categoryId" element={<ArticlePage />} />
//             <Route path="articles/:categoryId" element={<ArticlePage />} />

//             <Route path="article-detail" element={<ArticleDetail />} />
//             <Route
//               path="category/:categoryId/:subtopic"
//               element={<ArticleDetail />}
//             />
//           </Route>
//         </Routes>
//       </div>
//     </AuthProvider>
//   );
// }

// export default App;

import React from "react";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// Layout & Context
import MainLayout from "./components/Layout/MainLayout";
import { AuthProvider } from "./context/AuthContext";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Membership from "./pages/Membership";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Videos from "./pages/Videos";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";

// Important Article Pages
import Articles from "./pages/Articles"; 
import ArticlesList from "./pages/ArticlesList"; 
import ArticleDetail from "./pages/ArticleDetail";

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="membership" element={<Membership />} />
            <Route path="login" element={<Login />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="videos" element={<Videos />} />
            <Route path="termsconditions" element={<TermsConditions />} />
            <Route path="privacypolicy" element={<PrivacyPolicy />} />


            <Route path="articles/:categoryId" element={<Articles />} />

            <Route path="filtered-articles" element={<ArticlesList />} />

            <Route path="article/:slug" element={<ArticleDetail />} />
          </Route>
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;