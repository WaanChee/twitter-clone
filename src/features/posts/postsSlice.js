import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const BASE_URL =
  "https://440e801b-ed71-4d76-b6c2-3db1c3cc55a9-00-3isthedoyetqv.sisko.replit.dev";

export const savePost = createAsyncThunk(
  "posts/savePost",
  async (postContent) => {
    const token = localStorage.getItem("authToken"); //4q3fsdfwdfsd5gsghyw
    const decode = jwtDecode(token); // {email: john@mailcom, name: John}
    const userId = decode.id;

    const data = {
      title: "",
      content: postContent,
      user_id: userId,
    };

    const response = await axios.post(`${BASE_URL}/posts`, data);
    return response.data; // WILL BE action.payload = {id: 3, content: 'A post from my website', userId: 3}
  }
);

export const fetchPostsByUser = createAsyncThunk(
  "posts/fetchPostsByUser",
  async (userId) => {
    const response = await fetch(`${BASE_URL}/posts/user/${userId}`);
    return response.json();
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState: { posts: [], loading: true },
  reducers: {}, // Synchronous = Immediate!
  extraReducers: (builder) => {
    builder.addCase(fetchPostsByUser.fulfilled, (state, action) => {
      state.loading = false;
      state.posts = action.payload; // [{id: 1, content:'Hello world'}, {...}]
    }),
      builder.addCase(savePost.fulfilled, (state, action) => {
        state.posts = [action.payload, ...state.posts];
      });
    /* posts = 
    [
        {id: 3, content: 'A post from my website', userId: 3}
        {id: 3, content: 'A post from my website', userId: 3}
        {id: 3, content: 'A post from my website', userId: 3}
    ]
    */
  }, // Asynchronous = Takes time
});

export default postsSlice.reducer;
