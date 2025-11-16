import { createSlice } from '@reduxjs/toolkit';
import { newsEvents } from '../data/newsEvents';

const newsEventsSlice = createSlice({
    name: 'newsEvents',
    initialState: newsEvents,
    reducers: {
        updateNewsEvents: (state, action) => {
            return { ...state, ...action.payload };
        }
    }
});

export const { updateNewsEvents } = newsEventsSlice.actions;
export default newsEventsSlice.reducer;
