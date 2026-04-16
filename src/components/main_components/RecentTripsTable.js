"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Badge, Spinner } from "flowbite-react";
import { getOrdersThunk } from "../../redux/orders/ordersSlice";

const statusColor = {
  completed: "success",
  in_progress: "warning",
  cancelled: "failure",
};

export function RecentTripsTable() {
  const dispatch = useDispatch();
  const { items: orders, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(getOrdersThunk());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10">
        <Spinner size="lg" />
        <span className="ml-3 text-gray-500 dark:text-gray-400">Loading orders...</span>
      </div>
    );
  }

  if (!orders.length) {
    return (
      <p className="py-8 text-center text-gray-500 dark:text-gray-400">
        No orders yet. Browse designs above and place your first order!
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table hoverable>
        <Table.Head>
          <Table.HeadCell>Order ID</Table.HeadCell>
          <Table.HeadCell>Customer</Table.HeadCell>
          <Table.HeadCell>Item</Table.HeadCell>
          <Table.HeadCell>Price</Table.HeadCell>
          <Table.HeadCell>Date</Table.HeadCell>
          <Table.HeadCell>Status</Table.HeadCell>
        </Table.Head>
        <Table.Body className="divide-y">
          {orders.slice(0, 10).map((order) => (
            <Table.Row key={order.$id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
              <Table.Cell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                {order.$id?.slice(0, 8)}
              </Table.Cell>
              <Table.Cell>{order.customer || "—"}</Table.Cell>
              <Table.Cell>{order.item_sold || "—"}</Table.Cell>
              <Table.Cell>{order.item_price || "—"}</Table.Cell>
              <Table.Cell>{order.sold_date || "—"}</Table.Cell>
              <Table.Cell>
                <Badge color={statusColor[order.status] || "info"}>
                  {order.status?.replace("_", " ") || "—"}
                </Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  );
}
