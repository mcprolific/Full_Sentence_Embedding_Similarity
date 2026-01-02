function SimilarityForm({ query, setQuery, onSubmit, loading }) {
  return (
    <div className="form-card">
      <h2>Sentence Embedding Similarity</h2>
      <p>Enter a sentence to check similarity:</p>

      <input
        type="text"
        placeholder="Type your sentence here..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={onSubmit} disabled={loading || query.trim() === ""}>
        {loading ? "Analyzing..." : "Analyze Similarity"}
      </button>
    </div>
  );
}

export default SimilarityForm;
