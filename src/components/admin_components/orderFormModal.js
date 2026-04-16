"use client";

import {
  Button,
  Checkbox,
  Label,
  Modal,
  TextInput,
  Textarea,
  Spinner,
} from "flowbite-react";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { MdPayments } from "react-icons/md";
import { addOrderThunk } from "../../redux/orders/ordersSlice";

export function OrderFormComponent({ openModal, setOpenModal }) {
  const emailInputRef = useRef(null);
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    customer: "",
    return_customer: false,
    item_sold: "",
    item_price: "",
    item_cost: "",
    supplier: "",
    sold_from: "",
    sold_date: "",
    description: "",
    status: "in_progress",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    await dispatch(addOrderThunk(form));
    setSubmitting(false);
    setForm({
      customer: "",
      return_customer: false,
      item_sold: "",
      item_price: "",
      item_cost: "",
      supplier: "",
      sold_from: "",
      sold_date: "",
      description: "",
      status: "in_progress",
    });
    setOpenModal(false);
  };

  return (
    <Modal
      show={openModal}
      size="5xl"
      dismissible
      popup
      onClose={() => setOpenModal(false)}
      initialFocus={emailInputRef}
    >
      <Modal.Header />
      <Modal.Body>
        <div className="space-y-6">
          <h3 className="text-center text-2xl font-bold text-slate-800 dark:text-slate-300">
            Create Order
          </h3>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="customer" value="Customer Name" />
            </div>
            <TextInput id="customer" name="customer" value={form.customer} onChange={handleChange} required />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="return_customer" name="return_customer" checked={form.return_customer} onChange={handleChange} />
            <Label htmlFor="return_customer">Is return customer</Label>
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="item_sold" value="Item Sold" />
            </div>
            <TextInput id="item_sold" name="item_sold" value={form.item_sold} onChange={handleChange} type="text" required />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="item_price" value="Item Sold Price" />
            </div>
            <TextInput id="item_price" name="item_price" value={form.item_price} onChange={handleChange} type="text" required />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="item_cost" value="Item Cost" />
            </div>
            <TextInput id="item_cost" name="item_cost" value={form.item_cost} onChange={handleChange} type="text" required />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="supplier" value="Supplier" />
            </div>
            <TextInput id="supplier" name="supplier" value={form.supplier} onChange={handleChange} type="text" required />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="sold_from" value="Sold From" />
            </div>
            <TextInput id="sold_from" name="sold_from" value={form.sold_from} onChange={handleChange} type="text" required />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="sold_date" value="Sold Date" />
            </div>
            <TextInput id="sold_date" name="sold_date" value={form.sold_date} onChange={handleChange} type="date" required />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="description" value="Order Description" />
            </div>
            <Textarea id="description" name="description" value={form.description} onChange={handleChange} type="text" />
          </div>
          <div className="flex items-center justify-evenly">
            <div className="flex items-center gap-2">
              <Checkbox id="in_progress" name="status" checked={form.status === "in_progress"} onChange={() => setForm((p) => ({ ...p, status: "in_progress" }))} />
              <Label htmlFor="in_progress">In Progress</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="completed" name="status" checked={form.status === "completed"} onChange={() => setForm((p) => ({ ...p, status: "completed" }))} />
              <Label htmlFor="completed">Completed</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="cancelled" name="status" checked={form.status === "cancelled"} onChange={() => setForm((p) => ({ ...p, status: "cancelled" }))} />
              <Label htmlFor="cancelled">Cancelled</Label>
            </div>
          </div>
          <div className="w-full">
            <Button color="green" onClick={handleSubmit} disabled={submitting}>
              {submitting ? (
                <Spinner size="sm" className="mr-2" />
              ) : (
                <MdPayments
                  className="mr-2 text-gray-500 dark:text-gray-300"
                  size={24}
                />
              )}
              {submitting ? "Creating..." : "Create Order"}
            </Button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
}
