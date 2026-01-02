import { useState } from "react";
import Navbar from "./components/Navbar";
import SimilarityForm from "./components/SimilarityForm";
import ResultCard from "./components/ResultCard";
import ScoreList from "./components/ScoreList";
import Notes from "./components/Notes";
import Home from "./page/Home";
import About from "./components/About";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [active, setActive] = useState("Home");
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeSimilarity = async () => {
    setLoading(true);
    const response = await fetch("http://127.0.0.1:8000/similarity", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query })
    });
    const data = await response.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="app-container">
      <Navbar active={active} setActive={setActive} />

      {active === "Home" && <Home />}
      {active === "Exercise" && (
        <div className="section">
          <SimilarityForm
            query={query}
            setQuery={setQuery}
            onSubmit={analyzeSimilarity}
            loading={loading}
          />
          {result && (
            <>
              <ResultCard result={result} />
              <ScoreList scores={result.all_scores} />
            </>
          )}
        </div>
      )}
      {active === "About" && <About />}
      {active === "Notes" && <Notes />}

      {/* Footer (appears on ALL pages) */}
      <Footer />
    </div>
  );
}

export default App;
