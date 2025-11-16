import { createSlice } from '@reduxjs/toolkit';
import { testUser } from '../data/user';

const userSlice = createSlice({
    name: 'user',
    initialState: testUser,
    reducers: {
        updateUser: (state, action) => {
            return { ...state, ...action.payload };
        }
    }
});

export const { updateUser } = userSlice.actions;
export default userSlice.reducer;
