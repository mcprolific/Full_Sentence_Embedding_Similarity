function ResultCard({ result }) {
  return (
    <div className="result-card">
      <h3>Query</h3>
      <p className="query-text">{result.query}</p>

      <div className="highlight">
        <div>
          <h4>Most Similar</h4>
          <p>{result.most_similar.sentence}</p>
          <span>Score: {result.most_similar.similarity}</span>
        </div>

        <div>
          <h4>Least Similar</h4>
          <p>{result.least_similar.sentence}</p>
          <span>Score: {result.least_similar.similarity}</span>
        </div>
      </div>

      <h4>Observations</h4>
      <p className="observation">{result.observations}</p>

      <h4>Recommended Similarity Threshold</h4>
      <p className="threshold">{result.recommended_similarity_threshold}</p>
    </div>
  );
}

export default ResultCard;
