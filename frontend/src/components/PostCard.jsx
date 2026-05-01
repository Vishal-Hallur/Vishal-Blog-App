import { Link } from "react-router-dom";

const PostCard = ({ post, user, onDelete }) => {
  return (
    <div style={{
      background: "white",
      padding: "15px",
      margin: "15px",
      borderRadius: "8px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      
      <h3>
        <Link to={`/post/${post._id}`}>{post.title}</Link>
      </h3>

      {post.media && (
  post.media.includes("video") ? (
    <video
      controls
      style={{
        width: "50%",
        maxHeight: "400px",
        borderRadius: "8px"
      }}
    >
      <source src={post.media} />
    </video>
  ) : (
    <img
      src={post.media}
      alt="post"
      style={{
        width: "50%",
        maxHeight: "350px",
        objectFit: "cover",
        borderRadius: "8px"
      }}
    />
  )
)}

      <p>{post.content.substring(0, 100)}</p>

      <small>
        By: {post.author?.name || "Unknown"}
      </small>

      <br /><br />

      {user && (
        <>
          <Link to={`/edit/${post._id}`}>✏️ Edit</Link>{" "}
          <button onClick={() => onDelete(post._id)}>
            ❌ Delete
          </button>
        </>
      )}
    </div>
  );
};

export default PostCard;