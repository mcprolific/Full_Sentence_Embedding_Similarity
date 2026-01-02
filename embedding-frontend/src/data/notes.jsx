// notes.jsx
import React from "react";

const notes = [
    {
        id: 1,
        title: "Module 1: Introduction to RAG",
        level: "Beginner",
        prerequisites: "Understanding of LLMs and Prompt Engineering",
        content: `
<hr/>

<h2>Learning Objectives</h2>
<ul>
  <li>Explain the key limitations of standalone LLMs</li>
  <li>Define Retrieval-Augmented Generation (RAG) and its core concept</li>
  <li>Identify use cases where RAG is the appropriate solution</li>
  <li>Distinguish between RAG, fine-tuning, and prompt engineering</li>
  <li>Describe the high-level RAG pipeline (Indexing, Retrieval, Generation)</li>
  <li>Understand the value proposition of RAG systems</li>
</ul>
<hr/>

<h2>1. LLM Limitations Review</h2>
<h3>1.1 Knowledge Cutoff Dates</h3>
<p><strong>Problem:</strong> LLMs are trained on data up to a specific date and have no knowledge of events after that.</p>
<pre>
User: "Who did INEC declare as the winner of the Edo 2024 governorship election?"
LLM: "I don't have information about events after my knowledge cutoff in April 2023."
</pre>

<h3>1.2 Hallucinations and Factual Accuracy</h3>
<ul>
  <li>LLMs predict probable text, not factual text</li>
  <li>No mechanism to verify facts</li>
  <li>Can generate plausible but incorrect information</li>
</ul>
<p><strong>Consequences:</strong> Legal liability, medical risks, business decisions based on false data</p>

<h3>1.3 Domain-Specific Knowledge Gaps & Private Data</h3>
<ul>
  <li><strong>Company-specific:</strong> Internal processes, policies, product details</li>
  <li><strong>Proprietary:</strong> Trade secrets, unpublished research</li>
  <li><strong>Private:</strong> Customer data, confidential documents</li>
</ul>
<p><strong>Privacy Concerns:</strong> Can't send proprietary data to LLM training, need controlled access</p>

<h3>1.4 Dynamic and Real-Time Information</h3>
<p>Examples: Stock prices, weather, inventory, breaking news, account status</p>

<h3>Reflection Question</h3>
<p>In the applications, chatbots, or tools you’ve built using LLMs, can you identify situations where the model might fail or give unreliable results? Why do you think this happens, and how could it affect the users of your system?</p>
<hr/>

<h2>2. Introduction to RAG (Retrieval-Augmented Generation)</h2>
<blockquote>
<p><strong>Definition:</strong> RAG enhances LLM responses by retrieving relevant information from external sources and including it in the prompt context.</p>
</blockquote>
<p><strong>The Core Idea:</strong></p>
<ol>
  <li>Retrieve relevant information from external sources</li>
  <li>Augment the prompt with this retrieved information</li>
  <li>Generate a response based on both the query and the retrieved context</li>
</ol>

<h3>2.2 How RAG Addresses LLM Limitations</h3>
<table border="1" cellpadding="5" cellspacing="0">
<tr><th>LLM Limitation</th><th>How RAG Helps</th></tr>
<tr><td>Knowledge cutoff</td><td>Retrieve latest information from updated knowledge base</td></tr>
<tr><td>Hallucinations</td><td>Ground responses in retrieved factual documents</td></tr>
<tr><td>Domain gaps</td><td>Access specialized knowledge bases and documents</td></tr>
<tr><td>Private data</td><td>Retrieve from private document collections securely</td></tr>
<tr><td>Dynamic info</td><td>Query real-time databases and live data sources</td></tr>
</table>

<h3>Quick Decision Matrix</h3>
<table border="1" cellpadding="5" cellspacing="0">
<tr><th>Your Need</th><th>Best Approach</th></tr>
<tr><td>Access external/private documents</td><td><strong>RAG</strong></td></tr>
<tr><td>Change model behavior or style</td><td><strong>Fine-tuning</strong></td></tr>
<tr><td>Improve task performance with examples</td><td><strong>Prompt Engineering</strong> (few-shot)</td></tr>
<tr><td>Keep knowledge up-to-date</td><td><strong>RAG</strong></td></tr>
<tr><td>Teach specific output format</td><td><strong>Fine-tuning</strong> or <strong>Prompt Engineering</strong></td></tr>
<tr><td>Handle domain-specific language</td><td><strong>Fine-tuning</strong></td></tr>
<tr><td>Cost-effective knowledge updates</td><td><strong>RAG</strong></td></tr>
<tr><td>Reduce latency (no external calls)</td><td><strong>Fine-tuning</strong></td></tr>
<tr><td>Provide source citations</td><td><strong>RAG</strong></td></tr>
</table>

<h3>Detailed Comparison Table</h3>
<table border="1" cellpadding="5" cellspacing="0">
<tr>
<th>Dimension</th>
<th>Prompt Engineering</th>
<th>RAG</th>
<th>Fine-tuning</th>
</tr>
<tr>
<td>Primary Use Case</td>
<td>Improve task performance, provide examples, guide behavior</td>
<td>Access external knowledge, answer questions from documents</td>
<td>Teach new tasks, adapt to domain language, change behavior</td>
</tr>
<tr><td>Knowledge Update</td><td>N/A</td><td>Easy: update documents</td><td>Hard: retraining required</td></tr>
<tr><td>Cost</td><td>$</td><td>$$</td><td>$$$</td></tr>
<tr><td>Setup Time</td><td>Minutes</td><td>Hours to days</td><td>Days to weeks</td></tr>
<tr><td>Technical Complexity</td><td>Low</td><td>Medium</td><td>High</td></tr>
<tr><td>Latency</td><td>Low</td><td>Medium</td><td>Low</td></tr>
<tr><td>Accuracy on Knowledge</td><td>Low</td><td>High</td><td>Medium-High</td></tr>
<tr><td>Source Citations</td><td>No</td><td>Yes</td><td>No</td></tr>
<tr><td>Hallucination Risk</td><td>High</td><td>Low</td><td>Medium</td></tr>
<tr><td>When Knowledge Changes</td><td>Re-prompt</td><td>Update docs</td><td>Retrain</td></tr>
<tr><td>Data Requirements</td><td>Few examples</td><td>Document collection</td><td>Labeled training data</td></tr>
<tr><td>Best For</td><td>Formatting, reasoning, few-shot learning</td><td>Q&A, document search, knowledge retrieval</td><td>Domain adaptation, style change, new tasks</td></tr>
<tr><td>Scalability</td><td>High</td><td>Medium</td><td>High</td></tr>
<tr><td>Customization</td><td>Low</td><td>Medium</td><td>High</td></tr>
<tr><td>Maintenance</td><td>Low</td><td>Medium</td><td>High</td></tr>
<tr><td>Auditability</td><td>High</td><td>High</td><td>Low</td></tr>
</table>

<h2>3. RAG Use Cases</h2>
<h3>Common RAG Applications</h3>
<ul>
<li><strong>Document Q&A Systems:</strong> Search and answer questions from large document collections (e.g., legal contracts, research papers, corporate policies)</li>
<li><strong>Customer Support:</strong> Automated support using FAQs and documentation (e.g., e-commerce returns, troubleshooting)</li>
<li><strong>Knowledge Management:</strong> Centralize internal company knowledge (e.g., meeting notes, Slack messages, wikis, emails)</li>
<li><strong>Code & Technical Documentation:</strong> Search codebases and API documentation (e.g., function usage, integration guides, troubleshooting)</li>
</ul>

<h2>4. The RAG Pipeline Overview</h2>
<p>RAG systems consist of two main phases: <strong>Indexing (offline)</strong> and <strong>Query (online)</strong>.</p>

<h3>4.1 Indexing Phase (Offline)</h3>
<p><strong>Goal:</strong> Process documents and prepare them for efficient retrieval.</p>

<h4>Step 1: Document Collection</h4>
<ul>
<li>Gather documents from various sources (PDFs, databases, web pages)</li>
<li>Clean and normalize data</li>
</ul>

<h4>Step 2: Document Chunking</h4>
<ul>
<li>Split documents into smaller, manageable chunks (200-1000 tokens)</li>
<li>Include overlaps to preserve context</li>
</ul>
<pre>
Original Document (5000 words)
        ↓
Chunking (500 words per chunk)
        ↓
10 chunks with 50-word overlap
</pre>

<h4>Step 3: Embedding Generation</h4>
<ul>
<li>Convert chunks to numerical vectors (embeddings)</li>
<li>Vectors capture semantic meaning</li>
</ul>

<h4>Step 4: Vector Storage</h4>
<ul>
<li>Store embeddings in vector DBs along with metadata</li>
<li>Examples: FAISS, Pinecone, Chroma, Weaviate, Qdrant, Milvus</li>
</ul>

<h3>4.2 Query Phase (Online)</h3>
<ul>
<li>Process user query, embed it, find top-k similar chunks</li>
<li>Construct prompt using retrieved chunks and metadata</li>
<li>LLM generates response based on retrieved context + knowledge</li>
</ul>

<h3>4.3 Complete RAG Pipeline Diagram</h3>
<pre>
INDEXING PHASE (Offline)
Documents → Chunking → Embeddings → Vector Store
                                     ↓
                               [Document Index]

QUERY PHASE (Online)
User Query → Query Embedding → Similarity Search
                                   ↓
                           Retrieve Top-K Chunks
                                   ↓
                        Construct Augmented Prompt
                                   ↓
                                LLM Generation
                                   ↓
                               Answer + Sources
</pre>

<h2>5. Key Concepts</h2>
<h3>5.1 Embeddings</h3>
<p>Numerical representations of text to capture semantic meaning. Similar meanings → Similar vectors.</p>
<h3>5.2 Vector Similarity</h3>
<p>Cosine similarity measures angle between vectors; used to retrieve most relevant chunks.</p>
<h3>5.3 Top-k Retrieval</h3>
<p>Retrieve k most similar chunks; trade-off between recall and precision.</p>
<h3>5.4 Context Window</h3>
<p>Maximum tokens LLM can process; must accommodate system message + retrieved chunks + query + answer.</p>

<h2>6. Benefits of RAG</h2>
<ul>
<li>Up-to-Date Information</li>
<li>Reduced Hallucinations</li>
<li>Source Attribution</li>
<li>Domain Specialization</li>
<li>Cost-Effective Updates</li>
<li>Privacy and Security</li>
<li>Transparency</li>
</ul>

<h2>7. Limitations & Challenges</h2>
<ul>
<li>Retrieval Quality</li>
<li>Complexity</li>
<li>Latency</li>
<li>Cost</li>
<li>Context Window Limitations</li>
<li>Chunking Challenges</li>
</ul>

<h2>8. When NOT to Use RAG</h2>
<ul>
<li>No External Knowledge Needed</li>
<li>Knowledge Fits in Prompt</li>
<li>Need Behavior Change, Not Knowledge</li>
<li>Extremely Low Latency Required</li>
<li>Privacy Constraints Prevent External Retrieval</li>
</ul>

<h2>9. Summary</h2>
<ol>
<li>LLMs have limitations: knowledge cutoff, hallucinations, lack of private data access</li>
<li>RAG addresses these by retrieving relevant information</li>
<li>RAG Pipeline: Index → Embed → Retrieve → Generate</li>
<li>Use RAG when external knowledge, frequent updates, or citations are needed</li>
<li>Don't use RAG when no external knowledge is needed or low latency is critical</li>
<li>Trade-offs: RAG adds complexity & latency but improves accuracy & traceability</li>
</ol>
  `
    },

    // NOTE 2
    {
        id: 2,
        title: "Module 2: Document Processing & Chunking",
        level: "Beginner to Intermediate",
        prerequisites: "Module 1 completed",
        content: `
<hr/>

<h2>Learning Objectives</h2>
<ul>
  <li>Explain why chunking is necessary in RAG systems</li>
  <li>Implement basic chunking strategies from scratch</li>
  <li>Choose appropriate chunk sizes for different use cases</li>
  <li>Understand the trade-offs between different chunking approaches</li>
  <li>Preserve and use document metadata effectively</li>
  <li>Handle different document formats (text, PDF)</li>
</ul>
<hr/>

<h2>1. Why Chunking Matters</h2>
<h3>1.1 The Problem with Whole Documents</h3>
<p>Imagine you have a 50-page legal contract and someone asks: <em>"What is the termination notice period?"</em></p>
<ul>
  <li>Too long for context windows – most LLMs have limited context (4K-128K tokens)</li>
  <li>Poor retrieval precision – embedding a whole document loses specificity</li>
  <li>Inefficient and costly – processing entire documents is slow and expensive</li>
</ul>

<h3>1.2 How Chunking Solves This</h3>
<p><strong>Chunking = Breaking documents into smaller, meaningful pieces</strong></p>
<ul>
  <li>Fits in context window</li>
  <li>More precise retrieval</li>
  <li>Better embeddings</li>
  <li>Faster and cheaper processing</li>
</ul>
<pre>
50-page contract
      ↓
Split into 100 chunks (500 words each)
      ↓
Embed each chunk separately
      ↓
Retrieve only the 3 most relevant chunks
</pre>

<h2>2. Understanding Chunk Size</h2>
<p>The most important decision in chunking: <strong>How big should chunks be?</strong></p>

<h3>2.1 The Chunk Size Trade-off</h3>

<h4>Small Chunks (100-300 tokens)</h4>
<ul>
  <li><strong>Pros:</strong> Very precise retrieval, specific answers, less noise</li>
  <li><strong>Cons:</strong> May lose context, split related information, need more chunks</li>
  <li><strong>Best for:</strong> FAQ systems, specific fact lookup</li>
</ul>

<h4>Medium Chunks (300-600 tokens)</h4>
<ul>
  <li><strong>Pros:</strong> Good balance of precision and context, keeps related info together, versatile</li>
  <li><strong>Cons:</strong> Middle ground, not optimized for any specific case</li>
  <li><strong>Best for:</strong> Most general RAG use cases (recommended starting point)</li>
</ul>

<h4>Large Chunks (600-1000+ tokens)</h4>
<ul>
  <li><strong>Pros:</strong> Preserves more context, better for complex info, fewer chunks to manage</li>
  <li><strong>Cons:</strong> Less precise retrieval, more irrelevant info, may exceed context limits</li>
  <li><strong>Best for:</strong> Research papers, narrative documents</li>
</ul>

<h3>2.2 Rule of Thumb</h3>
<p><strong>Start with 400-500 tokens (roughly 300-400 words)</strong></p>
<p>Adjust based on:</p>
<ul>
  <li>Document type (technical docs → smaller, narratives → larger)</li>
  <li>Query types (specific facts → smaller, summaries → larger)</li>
  <li>Testing and evaluation results</li>
</ul>
<p><em>Remember:</em> There's no perfect size – it depends on your use case!</p>
  `
    },

    // NOTE 3
    {
        id: 3,
        title: "Module 3: Embeddings & Semantic Search",
        level: "Beginner to Intermediate",
        prerequisites: "Module 2 completed",
        content: `
<hr/>

<h2>1. What Are Embeddings?</h2>
<h3>1.1 The Core Concept</h3>
<p><strong>Simple Definition:</strong><br/>
Embeddings are numerical representations of text that capture meaning.</p>

<p><strong>Think of it like this:</strong></p>
<ul>
  <li>Words are converted to numbers (vectors)</li>
  <li>Similar meanings → Similar numbers</li>
  <li>Computers can then do math with meaning!</li>
</ul>

<p><strong>Example:</strong></p>
<pre>
"cat"     → [0.2, -0.5, 0.8, 0.1, ...] (384 numbers)
"kitten"  → [0.3, -0.4, 0.7, 0.2, ...] (similar numbers!)
"car"     → [-0.1, 0.6, -0.3, 0.9, ...] (very different numbers)
</pre>

<h3>1.2 Why Do We Need Embeddings?</h3>
<p><strong>Problem:</strong> Computers don't understand text</p>
<p><strong>Traditional Approach (doesn't work for RAG):</strong></p>
<ul>
  <li>Keyword matching only matches exact words</li>
  <li>Misses synonyms: "cat" ≠ "kitten"</li>
  <li>No understanding of meaning or context</li>
</ul>
<p><strong>Embeddings Approach (used in RAG):</strong></p>
<ul>
  <li>Captures semantic meaning</li>
  <li>"cat" is similar to "kitten", "feline", "pet"</li>
  <li>Finds relevant content even with different words</li>
</ul>
<p><em>This is why embeddings enable semantic search!</em></p>

<hr/>

<h2>2. Generating Your First Embeddings</h2>
<h3>2.1 Setup</h3>
<pre>
!pip install -q sentence-transformers

from sentence_transformers import SentenceTransformer
import numpy as np

print("Libraries imported successfully!")
</pre>

<h3>2.2 Load an Embedding Model</h3>
<pre>
print("Loading embedding model...")
model = SentenceTransformer('all-MiniLM-L6-v2')
print("Model loaded!")
print(f"Model produces {model.get_sentence_embedding_dimension()} dimensional embeddings")
</pre>

<h3>2.3 Generate Embeddings</h3>
<pre>
text = "The cat sat on the mat"
embedding = model.encode(text)

print(f"Original text: {text}")
print(f"Embedding shape: {embedding.shape}")
print(f"\nFirst 10 values: {embedding[:10]}")
</pre>
<p><strong>What just happened?</strong></p>
<ul>
  <li>Input: 6 words</li>
  <li>Output: 384 numbers (vector)</li>
  <li>These numbers capture the meaning of the sentence</li>
  <li>We can now do math with meaning!</li>
</ul>

<hr/>

<h2>3. Similarity: The Heart of RAG</h2>
<h3>3.1 Cosine Similarity Explained</h3>
<p>Measures how similar two vectors are. Range: -1 to 1</p>
<ul>
  <li>1.0 = Identical meaning</li>
  <li>0.8-0.9 = Very similar</li>
  <li>0.5-0.7 = Somewhat related</li>
  <li>&lt;0.3 = Not related</li>
</ul>

<pre>
def cosine_similarity(vec1, vec2):
    dot_product = np.dot(vec1, vec2)
    norm1 = np.linalg.norm(vec1)
    norm2 = np.linalg.norm(vec2)
    return dot_product / (norm1 * norm2)
</pre>

<h3>3.2 Testing Similarity</h3>
<p>Sample sentences:</p>
<pre>
sentences = [
    "The cat sat on the mat",
    "A feline rested on the rug",
    "Dogs are loyal animals",
    "Python is a programming language"
]
</pre>
<p>Generate embeddings and compare:</p>
<pre>
embeddings = model.encode(sentences)
for i, sentence in enumerate(sentences):
    similarity = cosine_similarity(embeddings[0], embeddings[i])
    print(f"Similarity to '{sentence}': {similarity:.3f}")
</pre>

<hr/>

<h2>4. Building a Simple Semantic Search</h2>
<h3>4.1 Document Collection</h3>
<pre>
documents = [
    "Python is a high-level programming language known for simplicity",
    "Machine learning enables computers to learn from data",
    ...
]
</pre>

<h3>4.2 Embed Documents</h3>
<pre>
doc_embeddings = model.encode(documents)
</pre>

<h3>4.3 Search Function</h3>
<pre>
def search(query, documents, doc_embeddings, top_k=3):
    query_embedding = model.encode(query)
    similarities = [(doc, cosine_similarity(query_embedding, doc_emb)) 
                    for doc, doc_emb in zip(documents, doc_embeddings)]
    similarities.sort(key=lambda x: x[1], reverse=True)
    return similarities[:top_k]
</pre>

<h3>4.4 Try It Out!</h3>
<p>Queries like "What is artificial intelligence?" will retrieve semantically related documents even if wording differs.</p>

<hr/>

<h2>5. Understanding Embedding Models</h2>
<p>Popular models, dimensions, speed, domain usage:</p>
<table>
<tr><th>Model</th><th>Dimensions</th><th>Speed</th><th>Best For</th></tr>
<tr><td>all-MiniLM-L6-v2</td><td>384</td><td>Fast</td><td>General purpose, starter</td></tr>
<tr><td>all-mpnet-base-v2</td><td>768</td><td>Medium</td><td>Higher quality</td></tr>
</table>

<hr/>

<h2>6. Embedding Dimensions Explained</h2>
<ul>
  <li>More dimensions → capture nuanced meaning, slower, more storage</li>
  <li>Fewer dimensions → faster, cheaper, may lose subtle meaning</li>
  <li>384-768 dimensions work well for most RAG use cases</li>
</ul>

<hr/>

<h2>7. Practical Tips for Using Embeddings</h2>
<ul>
  <li>Use same model for queries and documents</li>
  <li>Embed at chunk level, not whole document</li>
  <li>Do not mix different embedding models</li>
  <li>Do not embed extremely long texts; chunk first</li>
  <li>Embed once, store embeddings, reuse</li>
</ul>

<hr/>

<h2>8. Complete Example: Mini RAG Retriever</h2>
<p>Combines chunking and embeddings with similarity search.</p>
<pre>
class SimpleRetriever:
    def __init__(self, model_name='all-MiniLM-L6-v2'):
        self.model = SentenceTransformer(model_name)
        self.chunks = []
        self.embeddings = None
    ...
</pre>

<hr/>

<h2>9. Summary</h2>
<ul>
  <li>Embeddings convert text to numbers capturing meaning</li>
  <li>Similar meanings → similar vectors</li>
  <li>Cosine similarity measures semantic similarity</li>
  <li>Choose models wisely: speed vs quality vs domain</li>
  <li>Embed once, store forever; same model for queries and documents</li>
  <li>This enables semantic search, the core of RAG retrieval</li>
</ul>

<hr/>`
    },
    {
  id: 4,
  title: "Practice Exercises",
  level: "Exercises",
  prerequisites: "Practice 1, 2 & 3 completed",
  content: `
<hr/>
<h3>Exercise 1: Understanding Embedding Similarity</h3>
<p><strong>Task:</strong> Explore how embeddings capture semantic similarity between different texts.</p>

<h4>Instructions:</h4>
<ol>
  <li>Use the sample sentences below:
    <pre>
sentences = [
    "The dog is playing in the park",
    "A puppy is running outside",
    "The cat is sleeping on the couch",
    "Python is a programming language",
    "Machine learning models need data",
    "I love coding in Python"
]
    </pre>
  </li>
  <li>Generate embeddings for all sentences using <code>all-MiniLM-L6-v2</code>.</li>
  <li>Calculate similarity scores between:
    <ul>
      <li>Sentence 1 and all others</li>
      <li>Sentence 4 and all others</li>
    </ul>
  </li>
  <li>Answer these questions:
    <ul>
      <li>Which sentences are most similar to "The dog is playing in the park"?</li>
      <li>Which sentences are most similar to "Python is a programming language"?</li>
      <li>What similarity threshold would you use to filter unrelated content?</li>
    </ul>
  </li>
</ol>

<h4>Expected Output:</h4>
<pre>
Similarity Analysis:

Query: "The dog is playing in the park"
Most similar: ?
Least similar: ?
Observations: ?

Query: "Python is a programming language"
Most similar: ?
Least similar: ?
Observations: ?

Recommended similarity threshold: ?
</pre>

<hr/>

<h3>Exercise 2: Chunk Size Impact on Retrieval</h3>
<p><strong>Task:</strong> Understand how chunk size affects retrieval quality.</p>

<h4>Instructions:</h4>
<ol>
  <li>Use this long document:
    <pre>
document = """
Artificial intelligence (AI) is intelligence demonstrated by machines, in contrast to
the natural intelligence displayed by humans and animals. Leading AI textbooks define
the field as the study of intelligent agents: any device that perceives its environment
and takes actions that maximize its chance of successfully achieving its goals.

Machine learning is a subset of artificial intelligence that focuses on the use of data
and algorithms to imitate the way that humans learn, gradually improving its accuracy.
Machine learning is an important component of the growing field of data science.

Deep learning is part of a broader family of machine learning methods based on artificial
neural networks with representation learning. Learning can be supervised, semi-supervised
or unsupervised. Deep learning architectures such as deep neural networks, deep belief
networks, recurrent neural networks and convolutional neural networks have been applied
to fields including computer vision, speech recognition, natural language processing,
machine translation, and bioinformatics.

Natural language processing is a subfield of linguistics, computer science, and artificial
intelligence concerned with the interactions between computers and human language, in
particular how to program computers to process and analyze large amounts of natural
language data. Challenges in natural language processing frequently involve speech
recognition, natural language understanding, and natural language generation.
"""
    </pre>
  </li>
  <li>Chunk this document using 3 different sizes:
    <ul>
      <li>Small: 100 characters</li>
      <li>Medium: 200 characters</li>
      <li>Large: 400 characters</li>
    </ul>
  </li>
  <li>For each chunk size:
    <ul>
      <li>Create embeddings</li>
      <li>Test with query: "What is machine learning?"</li>
      <li>Retrieve top 3 chunks</li>
    </ul>
  </li>
  <li>Compare results:
    <ul>
      <li>Which chunk size gave the most focused answer?</li>
      <li>Which gave the most complete answer?</li>
      <li>Which had the best balance?</li>
    </ul>
  </li>
</ol>

<h4>Expected Output:</h4>
<pre>
Chunk Size Comparison:

Small Chunks (100 chars):
- Number of chunks: ?
- Top result: "?"
- Score: ?
- Analysis: ?

Medium Chunks (200 chars):
- Number of chunks: ?
- Top result: "?"
- Score: ?
- Analysis: ?

Large Chunks (400 chars):
- Number of chunks: ?
- Top result: "?"
- Score: ?
- Analysis: ?

Best chunk size for this use case: ? because ?
</pre>
`
}



];

export default notes;
