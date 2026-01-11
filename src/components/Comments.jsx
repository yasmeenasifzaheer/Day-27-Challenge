import { useState } from "react";

function Comments({ comments, addComment }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim() === "") return;
    addComment(text);
    setText("");
  };

  return (
    <div className="comments">
      <h3>Comments</h3>

      <div className="comment-list">
        {comments.length === 0 && <p>No comments yet</p>}
        {comments.map((comment, index) => (
          <div key={index} className="comment">
            {comment}
          </div>
        ))}
      </div>

      <textarea
        placeholder="Write a comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSubmit}>Add Comment</button>
    </div>
  );
}

export default Comments;
