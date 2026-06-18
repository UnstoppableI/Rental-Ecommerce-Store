import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    product: [],
    userInfo: null,
}

export const bazarSlice = createSlice({
    name: "bazar",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = state.product.find(
                (item) => item.id === action.payload.id
            )

            if (item) {
                item.quantity = (item.quantity || 1) + 1
            } else {
                state.product.push({ ...action.payload, quantity: 1 })
            }
        },
        removeFromCart: (state, action) => {
            state.product = state.product.filter(
                (item) => item.id !== action.payload
            )
        },
        updateCartQuantity: (state, action) => {
            const item = state.product.find(
                (item) => item.id === action.payload.id
            )
            if (item) {
                item.quantity = action.payload.quantity
            }
        },
        incrementQuantity: (state, action) => {
            const item = state.product.find(
                (item) => item.id === action.payload.id
            )
            if (item) {
                item.quantity = (item.quantity || 1) + 1
            }
        },
        decrementQuantity: (state, action) => {
            const item = state.product.find(
                (item) => item.id === action.payload.id
            )
            if (item) {
                if ((item.quantity || 1) === 1) {
                    state.product = state.product.filter(
                        (p) => p.id !== action.payload.id
                    )
                } else {
                    item.quantity = (item.quantity || 1) - 1
                }
            }
        },
        deleteItem: (state, action) => {
            state.product = state.product.filter(
                (item) => item.id !== action.payload
            )
        },
        resetCart: (state) => {
            state.product = []
        },
        addUser: (state, action) => {
            state.userInfo = action.payload
        },
        removeUser: (state) => {
            state.userInfo = null
        },
    },
})

export const {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    deleteItem,
    resetCart,
    incrementQuantity,
    decrementQuantity,
    addUser,
    removeUser,
} = bazarSlice.actions

export default bazarSlice.reducer
