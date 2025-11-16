import { createSlice } from '@reduxjs/toolkit';
import { testCompany } from '../data/company';

const companySlice = createSlice({
    name: 'company',
    initialState: testCompany,
    reducers: {
        updateCompany: (state, action) => {
            return { ...state, ...action.payload };
        }
    }
});

export const { updateCompany } = companySlice.actions;
export default companySlice.reducer;
