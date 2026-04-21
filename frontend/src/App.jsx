import { Link, Route, Routes } from "react-router-dom";

const Home = () => (
  <section className="page-card">
    <h1>KuppiConnect</h1>
    <p>MERN project initialized successfully.</p>
  </section>
);

const About = () => (
  <section className="page-card">
    <h1>About</h1>
    <p>Frontend is configured with React, Vite, and React Router.</p>
  </section>
);

function App() {
  return (
    <main className="app-shell">
      <nav className="top-nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </main>
  );
}

export default App;
