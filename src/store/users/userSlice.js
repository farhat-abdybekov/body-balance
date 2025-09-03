import { createSlice } from "@reduxjs/toolkit";
import { registerUser, loginUser } from "./userAction";
import { addDataToLocalStorage, updateToken } from "../../helpers/functions";

const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        loading: false,
        status: ''
    },
    reducers: {
        clearStatusState: (state) => {
            state.status = '';
        }
    },
    extraReducers: (builder) => {
        builder
            // REGISTER
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.status = '';
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.status = 'success';
                addDataToLocalStorage('user', action.payload.user);
                updateToken(action.payload.token);
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.status = 'error';
            })

            // LOGIN
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.status = '';
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.status = 'success';
                addDataToLocalStorage('user', action.payload.user);
                updateToken(action.payload.token);
            })
            .addCase(loginUser.rejected, (state) => {
                state.loading = false;
                state.status = 'error';
            });
    }
});

export const { clearStatusState } = userSlice.actions;
export default userSlice.reducer;