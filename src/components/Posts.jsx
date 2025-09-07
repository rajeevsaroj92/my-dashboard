import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts,fetchPostById, addPost, updatePost, deletePost } from "../features/PostSlice";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";

export default function Posts() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.posts);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleAdd = () => {
    if (!title || !body) return;
    dispatch(addPost({ title, body, userId: 1 }));
    setTitle("");
    setBody("");
  };

  const handleDetails = (postID) => {
    navigate(`/blogs/${postID}`);
  dispatch(fetchPostById(postID));
};

  const handleUpdate = (post) => {
    const updated = { ...post, title: post.title + " (Updated)" };
        navigate(`/blogs/edit-post/${post.id}`);
    dispatch(updatePost(updated));
  };

  const handleDelete = (id) => {
    dispatch(deletePost(id));
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <section className="pt-4">
      <h1 className="text-center">Posts CRUD with Redux</h1>

      <div className="d-flex justify-content-center my-5">
        <input
          className="ps-2"
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="ms-3 ps-2"
          type="text"
          placeholder="Enter body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <Button  className="ms-3" variant="primary" onClick={handleAdd}>Add Post</Button>
      </div>

      <div className="row gx-3 gy-3 flex-wrap">
        {items.slice(0, 20).map((post) => (
          <div className="col-3"  key={post.id}>
          <Card className="h-100">
            
              <Card.Body>
              <Card.Title>{post.title.length > 25 ? post.title.substring(0, 25) + '...' : post.title  }</Card.Title>
              <Card.Text>{post.body}</Card.Text>
              <Button className="me-2" variant="primary" onClick={() => handleDetails(post.id)}>Details</Button>
              <Button className="me-2" variant="outline-secondary" onClick={() => handleUpdate(post)}>Update</Button>
              <Button variant="outline-secondary" onClick={() => handleDelete(post.id)}>Delete</Button>
            </Card.Body>
            
            
          </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
