type CartItem = {
  name: string;
  price: string;
  quantity: number;
  total_price: string;
};

type CartData = {
  items: CartItem[];
  grandTotal: number;
};

type CartSidebarProps = {
  cart: CartData;
};

function CartSidebar({
  cart,
}: CartSidebarProps) {

  const totalItems =
    cart.items.reduce(
      (sum, item) =>
        sum + item.quantity,
      0
    );

  return (

    <div className="cart-sidebar">

      <div className="cart-left">

        🛒 Cart

        <span className="cart-count">
          ({totalItems} Items)
        </span>

      </div>

      <div className="cart-right">

        <span className="cart-price">
          ₹{cart.grandTotal}
        </span>

        <button
          className="checkout-btn"
        >
          Checkout →
        </button>

      </div>

    </div>

  );

}

export default CartSidebar;