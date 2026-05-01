import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import PostCard from "../components/PostCard";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  // Fetch all posts
  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Delete post
  const handleDelete = async (id) => {
    try {
      await API.delete(`/posts/${id}`, {
        headers: {
          Authorization: user.token,
        },
      });

      // Remove deleted post from UI
      setPosts(posts.filter((post) => post._id !== id));
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  // Loading UI
  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>All Blogs</h2>

      {posts.length === 0 ? (
        <p style={{ textAlign: "center" }}>No posts available</p>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            user={user}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
};

export default Home;