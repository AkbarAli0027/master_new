// import { cartActionTypes } from '../actions/cartActions/cartActionTypes'

// const initialCartState = {
//   cartItems: [],
// }

// const cartReducer = (state = initialCartState, action) => {
//   const { payload } = action
//   switch (action.type) {
//     case cartActionTypes.ADD_TO_CART:
//       return {
//         ...state,
//         cartItems: addNewProductToCart(state.cartItems, payload),
//       }
//     case cartActionTypes.REMOVE_FROM_CART:
//       return {
//         ...state,
//         cartItems: state.cartItems.filter(
//           (cartItem) => cartItem.id !== payload.id
//         ),
//       }
//     case cartActionTypes.REDUCE_CART_ITEM_QUANTITY:
//       return {
//         ...state,
//         cartItems: state.cartItems.map((cartItem) =>
//           cartItem.id === payload.id
//             ? { ...cartItem, quantity: cartItem.quantity - 1 }
//             : cartItem
//         ),
//       }
//     case cartActionTypes.CLEAR_CART:
//       return {
//         ...state,
//         cartItems: [],
//       }
//     case cartActionTypes.SET_TO_CART:
//       return {
//         ...state,
//         cartItems: setProductToCart(state.cartItems, payload),
//       }
//     default:
//       return state
//   }
// }

// function addNewProductToCart(cartItems, cartToAdd) {
//   const isInCart = !!cartItems.find((cartItem) => cartItem.id === cartToAdd.id)
//   if (isInCart) {
//     return cartItems.map((cartItem) => {
//       return cartItem.id === cartToAdd.id
//         ? { ...cartToAdd, quantity: cartItem.quantity + 1 }
//         : cartItem
//     })
//   }
//   return [...cartItems, { ...cartToAdd, quantity: 1 }]
// }

// function setProductToCart(cartItems, cartToAdd) {
//   const isInCart = !!cartItems.find((cartItem) => cartItem.id === cartToAdd.id)
//   if (isInCart) {
//     return cartItems.map((cartItem) => {
//       return cartItem.id === cartToAdd.id
//         ? { ...cartToAdd, quantity: cartItem.quantity + cartToAdd.quantity }
//         : cartItem
//     })
//   }
//   return [...cartItems, cartToAdd]
// }

// export default cartReducer



// store/reducers/cartReducer.js

import {
  ADD_TO_CART,
  REDUCE_CART_ITEM_QUANTITY,
  REMOVE_FROM_CART,
  CLEAR_CART,
} from '../actions/cartActions/cartActions'

const initialState = {
  cartItems: [],
}

const cartReducer = (state = initialState, action) => {
  switch (action.type) {

    case ADD_TO_CART: {
      const newItem = action.payload
      const existingIndex = state.cartItems.findIndex((i) => i.id === newItem.id)

      if (existingIndex !== -1) {
        // Mavjud item — quantity++
        const updatedItems = state.cartItems.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
        return { ...state, cartItems: updatedItems }
      }

      // Yangi item — quantity: 1
      return {
        ...state,
        cartItems: [...state.cartItems, { ...newItem, quantity: 1 }],
      }
    }

    case REDUCE_CART_ITEM_QUANTITY: {
      const updatedItems = state.cartItems
        .map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: (item.quantity || 1) - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
      return { ...state, cartItems: updatedItems }
    }

    case REMOVE_FROM_CART: {
      return {
        ...state,
        cartItems: state.cartItems.filter((item) => item.id !== action.payload.id),
      }
    }

    case CLEAR_CART:
      return { ...state, cartItems: [] }

    default:
      return state
  }
}

export default cartReducer