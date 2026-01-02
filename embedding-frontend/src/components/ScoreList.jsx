function ScoreList({ scores }) {
  return (
    <div className="score-list">
      <h3>All Similarity Scores</h3>
      <ul>
        {scores.map((item, index) => (
          <li key={index}>
            <span>{item.sentence}</span>
            <strong>{item.similarity}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ScoreList;
