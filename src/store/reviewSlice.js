import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BASE_URL } from "../utils/apiURL";
import { STATUS } from "../utils/status";

const initialState = {
    reviews: [],
    reviewsStatus: STATUS.IDLE
}

const reviewSlice = createSlice({
    name: "review",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchAsyncReviews.pending, (state, action) => {
            state.reviewsStatus = STATUS.LOADING;
        })

        .addCase(fetchAsyncReviews.fulfilled, (state, action) => {
            state.reviews = action.payload;
            state.reviewsStatus = STATUS.SUCCEEDED;
        })

        .addCase(fetchAsyncReviews.rejected, (state, action) => {
            state.reviewsStatus = STATUS.FAILED;
        })
    }
});

export const fetchAsyncReviews = createAsyncThunk('reviews/fetch', 
    async() => {
        const response = await fetch(`${BASE_URL}reviews.json`);
        const data = await response.json();
        return data;
    }
);

export const getAllReviews = (state) => state.review.reviews;
export const getReviewsStatus = (state) => state.review.reviewsStatus;

export default reviewSlice.reducer;
