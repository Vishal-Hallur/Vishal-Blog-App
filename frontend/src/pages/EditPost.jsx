import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

const EditPost = () => {
  const { id } = useParams();
  const [form, setForm] = useState({});
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/posts/${id}`).then(res => setForm(res.data));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.put(`/posts/${id}`, form, {
      headers: { Authorization: user.token }
    });

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={form.title || ""}
        onChange={(e) => setForm({...form, title: e.target.value})}
      />
      <textarea value={form.content || ""}
        onChange={(e) => setForm({...form, content: e.target.value})}
      />
      <button>Update</button>
    </form>
  );
};

export default EditPost;