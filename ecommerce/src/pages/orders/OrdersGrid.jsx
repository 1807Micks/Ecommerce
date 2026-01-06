import OrderHeader from "./OrderHeader";
import OrderDetails from "./OrderDetails";

export default function OrdersGrid({ orders, loadCart }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div
            key={order.id}
            className="order-container"
            data-testid="order-container"
          >
            <OrderHeader order={order} />

            <OrderDetails order={order} loadCart={loadCart} />
          </div>
        );
      })}
    </div>
  );
}
