import { createContext, useEffect, useMemo, useState } from 'react'

/**
 * Contexto principal del carrito.
 *
 * Responsabilidades:
 * - almacenar productos agregados
 * - persistir el carrito en localStorage
 * - exponer el estado global a la aplicación
 */
export const CartContext = createContext(null)

/**
 * Clave única para persistencia local del carrito.
 */
const CART_STORAGE_KEY = 'techkey-cart'

/**
 * Obtiene el estado inicial del carrito desde localStorage.
 *
 * Si localStorage no existe, falla o contiene datos inválidos,
 * el sistema devuelve un arreglo vacío para evitar romper la UI.
 *
 * @returns {Array} Lista inicial de productos en el carrito
 */
function getInitialCart() {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY)

    if (!storedCart) {
      return []
    }

    const parsedCart = JSON.parse(storedCart)

    return Array.isArray(parsedCart) ? parsedCart : []
  } catch (error) {
    console.error('No fue posible leer el carrito desde localStorage:', error)
    return []
  }
}

/**
 * Proveedor global del carrito.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @returns {JSX.Element}
 */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(getInitialCart)

  /**
   * Persiste el carrito en localStorage cada vez que cambia.
   */
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
    } catch (error) {
      console.error('No fue posible guardar el carrito en localStorage:', error)
    }
  }, [cartItems])

  /**
   * Agrega un producto al carrito.
   *
   * Si el producto ya existe, incrementa su cantidad.
   *
   * @param {object} product - Producto a agregar
   */
  function addToCart(product) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentItems, { ...product, quantity: 1 }]
    })
  }

  /**
   * Elimina completamente un producto del carrito.
   *
   * @param {string} productId - ID del producto a eliminar
   */
  function removeFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    )
  }

  /**
   * Incrementa la cantidad de un producto.
   *
   * @param {string} productId - ID del producto a incrementar
   */
  function increaseQuantity(productId) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    )
  }

  /**
   * Reduce la cantidad de un producto.
   *
   * Si la cantidad llega a 0, el producto se elimina del carrito.
   *
   * @param {string} productId - ID del producto a reducir
   */
  function decreaseQuantity(productId) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  /**
   * Vacía completamente el carrito.
   */
  function clearCart() {
    setCartItems([])
  }

  /**
   * Total de unidades dentro del carrito.
   */
  const totalItems = useMemo(() => {
    return cartItems.reduce((accumulator, item) => accumulator + item.quantity, 0)
  }, [cartItems])

  /**
   * Subtotal económico del carrito.
   */
  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (accumulator, item) => accumulator + item.price * item.quantity,
      0,
    )
  }, [cartItems])

  /**
   * Valor expuesto por el contexto.
   */
  const value = {
    cartItems,
    totalItems,
    subtotal,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}