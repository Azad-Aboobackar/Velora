import { createContext, useEffect, useMemo, useReducer } from 'react'
import api from '../services/api'
import { cartReducer, initialCart } from '../reducers/cartReducer'

export const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialCart, () => {
    try { return JSON.parse(localStorage.getItem('velora-cart')) || initialCart }
    catch { return initialCart }
  })

  useEffect(() => { localStorage.setItem('velora-cart', JSON.stringify(state)) }, [state])

  useEffect(() => {
    if (!state.items.length) return
    let active = true
    api.get('/products', { params: { limit: 100 } })
      .then((response) => {
        if (active) dispatch({ type: 'SYNC_STOCK', products: response.data.products })
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  const subtotal = useMemo(() => state.items.reduce((sum, item) => sum + (item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity, 0), [state.items])
  const total = subtotal + (subtotal >= 999 || subtotal === 0 ? 0 : 99)

  return <CartContext.Provider value={{ ...state, dispatch, subtotal, total }}>{children}</CartContext.Provider>
}
