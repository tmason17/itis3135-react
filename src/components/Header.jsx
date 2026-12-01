export default function Header() { return (

<header>
    {/* The site-title class identifies the main website heading. */}
    <h1 className="site-title">Tony Mason's Timeless Monkey | ITIS3135</h1>

    <p><em>No clock. No limits. Just progress.</em></p>

  <nav aria-label="Primary navigation">
    <a href="./#/">Home</a>
    {" | "}
    <a href="./#/introduction">Introduction</a>
    {" | "}
    <a href="./#/contract">Contract</a>
    {" | "}
    <a href="./#/about">About</a>
</nav>

    <nav aria-label="Secondary navigation">
        <a href="https://webpages.charlotte.edu/tmason17/itis3135/hobby/">Hobby</a>
        {" | "}
        <a href="https://tmason17.github.io/itis3135/stuff/crappy-page.htm">CRAPPY Page</a>
        {" | "}
        <a href="https://webpages.charlotte.edu/tmason17/itis3135/timelessmonkey/">Timeless Money Watches</a>
    </nav>
</header>

); }