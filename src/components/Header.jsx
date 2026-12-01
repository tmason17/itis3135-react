import { Link } from "react-router-dom";
export default function Header() { return (

<header>
    {/* The site-title class identifies the main website heading. */}
    <h1 className="site-title">Tony Mason's Timeless Monkey | ITIS3135</h1>

    <p><em>No clock. No limits. Just progress.</em></p>

    <nav aria-label="Primary navigation">
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/introduction">Introduction</Link>
        {" | "}
        <Link to="/contract">Contract</Link>
        {" | "}
        <Link to="/about">About</Link>
    </nav>

    <nav aria-label="Secondary navigation">
        <a href="https://webpages.charlotte.edu/tmason17/itis3135/hobby/">Hobby</a>
        {" | "}
        <a href="https://tmason17.github.io/itis3135/stuff/crApPy%20paGe%20%F0%9F%98%82.htm">CRAPPY Page</a>
        {" | "}
        <a href="https://webpages.charlotte.edu/tmason17/itis3135/timelessmonkey/">Timeless Money Watches</a>
    </nav>
</header>

); }