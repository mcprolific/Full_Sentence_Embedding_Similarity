import React from 'react'

const About = () => {
    return (
        <div className="section">
            <h1>How It Works</h1>
            <ul>
                <li>We use a pre-trained embedding model: <b>all-MiniLM-L6-v2</b></li>
                <li>Convert sentences into vectors (embeddings)</li>
                <li>Compute similarity using cosine similarity</li>
                <li>Backend (FastAPI) handles the computation</li>
                <li>Frontend (React) sends queries and displays results with animations</li>
            </ul>
            <p>
                This structure makes it easy to explain to beginners how embeddings
                capture semantic similarity and how frontend communicates with backend.
            </p>
        </div>
    )
}

export default About