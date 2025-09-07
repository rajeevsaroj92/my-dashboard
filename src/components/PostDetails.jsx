import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { fetchPostById } from "../features/PostSlice";
import { Container } from "react-bootstrap";

export default function PostDetail() {
  const { postID } = useParams();
  const dispatch = useDispatch();
  const { single, loading } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPostById(postID));
  }, [dispatch, postID]);

  if (loading) return <h2>Loading...</h2>;
  if (!single) return <h2>Post not found</h2>;

  return (

    <Container>


<div style={{ padding: "20px" }}>
      <h1>{single.title}</h1>
      <p>{single.body}</p>
      <Link to="/blogs">⬅ Back to Posts</Link>
    </div>
    </Container>

    
  );
}
