import React, { useEffect } from "react";
import notes from "../data/notes";
import "./Notes.css";

const Notes = () => {
  useEffect(() => {
    // Simple collapsible content for H2 headings
    const headings = document.querySelectorAll(".note-content.collapsible h2");
    headings.forEach((heading) => {
      heading.addEventListener("click", () => {
        heading.classList.toggle("active");
        const contentBody = heading.nextElementSibling;
        if (contentBody) contentBody.classList.toggle("active");
      });
    });
  }, []);

  return (
    <div className="notes-container">
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <h2>{note.title}</h2>
          <p><strong>Level:</strong> {note.level}</p>
          <p><strong>Prerequisites:</strong> {note.prerequisites}</p>
          <div
            className="note-content collapsible"
            dangerouslySetInnerHTML={{ __html: note.content }}
          />
          <hr />
        </div>
      ))}
    </div>
  );
};

export default Notes;
