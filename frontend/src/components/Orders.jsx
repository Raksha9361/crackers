import React, { useEffect, useState } from "react";
import API from "../api/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Orders</h1>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Email</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Total Price</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order._id}>
              <td>{order.customerName}</td>
              <td>{order.email}</td>
              <td>{order.product}</td>
              <td>{order.quantity}</td>
              <td>{order.totalPrice}</td>
              <td>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
