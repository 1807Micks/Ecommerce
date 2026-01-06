import Header from "../../components/Header";
import axios from "axios";
import { useEffect, useState } from "react";
import "./OrdersPage.css";
import OrdersGrid from "./OrdersGrid";
import OrdersFavicon from "../../assets/images/icons/orders-favicon.png";

export default function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    fetchOrders();
  }, []);
  return (
    <>
      <title>Orders</title>

      <Header cart={cart} />
      <link rel="icon" type="image/svg+xml" href={OrdersFavicon} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>
        <OrdersGrid orders={orders} loadCart={loadCart} />
      </div>
    </>
  );
}
