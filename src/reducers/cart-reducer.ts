import type { CartItem } from "../types/cart"
import type { Mypets } from "../types/mypet"
import { db } from "../data/db"

export type CartActions =
  | { type: "Add-to-cart"; payload: { pet: Mypets } }
  | { type: "remove-from-cart"; payload: { id: number } }
  | { type: "decrease-quantity"; payload: { id: number } }
  | { type: "increase-quantity"; payload: { id: number } }
  | { type: "clear-cart" }

export type CartState = {
  data: Mypets[]
  cart: CartItem[]
}

const MAX_ITEM = 5
const MIN_ITEM = 1

const initialCart = (): CartItem[] => {
  const localStorageCart = localStorage.getItem("cart")
  return localStorageCart ? JSON.parse(localStorageCart) : []
}

export const initialState: CartState = {
  data: db,
  cart: initialCart(),
}

export const cartReducer = (
  state: CartState = initialState,
  action: CartActions
): CartState => {
  switch (action.type) {
    case "Add-to-cart": {
      const petIndex = state.cart.findIndex(
        item => item.id === action.payload.pet.id
      )

      if (petIndex !== -1) {
        const cart = state.cart.map((item, index) =>
          index === petIndex && item.quantity < MAX_ITEM
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )

        return { ...state, cart }
      }

      const newItem: CartItem = {
        ...action.payload.pet,
        quantity: 1,
      }

      return {
        ...state,
        cart: [...state.cart, newItem],
      }
    }

    case "remove-from-cart":
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload.id),
      }

    case "decrease-quantity":
      return {
        ...state,
        cart: state.cart.map(pet =>
          pet.id === action.payload.id && pet.quantity > MIN_ITEM
            ? { ...pet, quantity: pet.quantity - 1 }
            : pet
        ),
      }

    case "increase-quantity":
      return {
        ...state,
        cart: state.cart.map(pet =>
          pet.id === action.payload.id && pet.quantity < MAX_ITEM
            ? { ...pet, quantity: pet.quantity + 1 }
            : pet
        ),
      }

    case "clear-cart":
      return {
        ...state,
        cart: [],
      }

    default:
      return state
  }
}
