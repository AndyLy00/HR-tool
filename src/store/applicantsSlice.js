import { createSlice } from '@reduxjs/toolkit';
import { applicants } from '../data/applicants';

const applicantsSlice = createSlice({
    name: 'applicants',
    initialState: applicants,
    reducers: {
        updateApplicants: (state, action) => {
            return { ...state, ...action.payload };
        }
    }
});

export const { updateApplicants } = applicantsSlice.actions;
export default applicantsSlice.reducer;
