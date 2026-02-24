import Navbar from "./Navbar";
import MobileNav from "./MobileNav";
import ThemeToggle from "./ThemeToggle";

export default function Layout({ children }) {
  return (
    <>
      <div className="background-wrapper">
        <div className="overlay-dark"></div>
        <div className="particles"></div>
      </div>

      <ThemeToggle />

      <Navbar />

      <main className="container">
        {children}
        {/* Spacer for Bottom Nav on mobile */}
        <div
          style={{ height: "80px", display: "block" }}
          className="mobile-only-spacer"
        ></div>
      </main>

      <MobileNav />
    </>
  );
}
