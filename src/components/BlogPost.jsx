import { useState } from "react";
import Comments from "./Comments";

function BlogPost() {
  const [comments, setComments] = useState([]);

  const addComment = (comment) => {
    setComments([...comments, comment]);
  };

  return (
    <div className="blog">
      <h2>Why Learn React?</h2>
      <p>
        React is a popular JavaScript library used for building fast and
        interactive user interfaces. It is component-based and easy to learn.
      </p>

      <Comments comments={comments} addComment={addComment} />
    </div>
  );
}

export default BlogPost;
