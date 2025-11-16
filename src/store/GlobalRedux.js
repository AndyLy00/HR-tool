import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import companyReducer from './companySlice';
import applicantsReducer from './applicantsSlice';
import newsEventsReducer from './newsEventsSlice';

const store = configureStore({
    reducer: {
        user: userReducer,
        company: companyReducer,
        applicants: applicantsReducer,
        newsEvents: newsEventsReducer
    }
});

export default store;
