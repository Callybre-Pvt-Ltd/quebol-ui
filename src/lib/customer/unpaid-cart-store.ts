const key = (restaurantId: string) => `quebol.cart.unpaid.${restaurantId}`

/**
 * Which online ticket the cart on this phone was turned into.
 *
 * The cart is kept until that ticket is paid for, so a guest whose payment does
 * not go through can switch to the counter without picking every dish again.
 */
export const unpaidCartStore = {
  get(restaurantId: string): string | null {
    return localStorage.getItem(key(restaurantId))
  },
  set(restaurantId: string, orderId: string) {
    localStorage.setItem(key(restaurantId), orderId)
  },
  clear(restaurantId: string) {
    localStorage.removeItem(key(restaurantId))
  },
}
