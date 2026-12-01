import { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Introduction from "./pages/Introduction";
import Contract from "./pages/Contract";
import About from "./pages/About";
function Layout() {
  const { pathname } = useLocation();
  const page = ({"/":"Home", "/introduction":"Introduction", "/contract":"Contract", "/about":"About"})[pathname] || "Home";
  useEffect(() => {
    document.title = `Tony Mason's Timeless Monkey | ITIS3135 | ${page}`;
    document.body.className = `page-${page.toLowerCase()}`;
  }, [page]);
  return <><Header /><Routes><Route path="/" element={<Home />} /><Route path="/introduction" element={<Introduction />} /><Route path="/contract" element={<Contract />} /><Route path="/about" element={<About />} /><Route path="*" element={<Home />} /></Routes><Footer /></>;
}
export default function App() { return <HashRouter><Layout /></HashRouter>; }
