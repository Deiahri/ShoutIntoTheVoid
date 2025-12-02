import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PostObj } from "@shared/types/post";

type FeedContext = {
  posts: PostObj[];
  scrollPos: number;
  fetching: boolean;
};

const initialState: FeedContext = {
  posts: [],
  scrollPos: 0,
  fetching: false,
};

const slice = createSlice({
  name: "Feed",
  initialState: initialState,
  reducers: {
    setPosts: (state, action: PayloadAction<PostObj[]>) => {
      state.posts = action.payload;
    },
    setFetching: (state, action: PayloadAction<boolean>) => {
      state.fetching = action.payload;
    }
  },
});


export const { setPosts, setFetching } = slice.actions;

export default slice.reducer;
