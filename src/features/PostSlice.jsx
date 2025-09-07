import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getPosts, getPostById, createPost, editPost, removePost } from "../services/postAPI";

// Thunks
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  return await getPosts();
});

// Single Post Details
export const fetchPostById = createAsyncThunk("posts/fetchPostById", async (postID) => {
  return await getPostById(postID);
});

export const addPost = createAsyncThunk("posts/addPost", async (newPost) => {
  return await createPost(newPost);
});

export const updatePost = createAsyncThunk("posts/updatePost", async (post) => {
  return await editPost(post);
});

export const deletePost = createAsyncThunk("posts/deletePost", async (id) => {
  return await removePost(id);
});



const postSlice = createSlice({
  name: "posts",
  initialState: {
    items: [],
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      // Get
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      // 📌 Get Single Post
      .addCase(fetchPostById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.loading = false;
        state.single = action.payload;
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Add
      .addCase(addPost.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // Update
      .addCase(updatePost.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })

      // Delete
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export default postSlice.reducer;
