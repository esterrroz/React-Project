import { createSlice } from '@reduxjs/toolkit'

const initVal = {
    name: 'the user',
    password: '1234',
    email: '1234@gmail.com',
    isLoggedIn: false
}


const userSlice = createSlice({
    name: "user",
    initialState: initVal,
    reducers: {
        login: (state, action) => {
            if (state.name === action.payload.name && state.email === action.payload.email && state.password === action.payload.password) {
                state.isLoggedIn = true
            }

        },
        logout: (state, action) => {
           state.isLoggedIn = false
        }
    }
})

export const { login, logout } = userSlice.actions
export default userSlice.reducer
