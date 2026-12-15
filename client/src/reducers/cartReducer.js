export const initialCart = { items: [] }

export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const found = state.items.find((item) => item.product === action.item.product)
      if (found) {
        return { items: state.items.map((item) => item.product === found.product
          ? { ...item, ...action.item, quantity: Math.min(item.quantity + action.item.quantity, action.item.stock) }
          : item) }
      }
      return { items: [{ ...action.item, quantity: Math.max(1, Math.min(action.item.quantity, action.item.stock)) }, ...state.items] }
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter((item) => item.product !== action.product) }
    case 'INCREMENT_QUANTITY':
      return { items: state.items.map((item) => item.product === action.product
        ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
        : item) }
    case 'DECREMENT_QUANTITY':
      return { items: state.items.map((item) => item.product === action.product
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item) }
    case 'SYNC_STOCK':
      return { items: state.items.map((item) => {
        const current = action.products.find((product) => product._id === item.product)
        if (!current) return null
        return { ...item, stock: current.stock, quantity: Math.max(1, Math.min(item.quantity, current.stock)) }
      }).filter(Boolean) }
    case 'CLEAR_CART':
      return initialCart
    default:
      return state
  }
}
