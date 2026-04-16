import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import NavBar from "./layouts/NavBar";
import {
  Button,
  Spinner,
  Table,
  Badge,
  Modal,
  TextInput,
  Label,
  Textarea,
  Select,
  Tabs,
} from "flowbite-react";
import {
  HiOutlineExclamationCircle,
  HiPlus,
  HiPencil,
  HiTrash,
} from "react-icons/hi";
import { FaBoxOpen, FaShoppingCart, FaPaintBrush } from "react-icons/fa";
import { getDesignsThunk, addDesignThunk, removeDesignThunk } from "../redux/designs/designsSlice";
import { getOrdersThunk, addOrderThunk, editOrderThunk, removeOrderThunk } from "../redux/orders/ordersSlice";
import { getInventoryThunk, addInventoryThunk, editInventoryThunk, removeInventoryThunk } from "../redux/inventory/inventorySlice";

// ─── EMPTY FORM STATES ────────────────────────────────────

const emptyDesign = {
  item_name: "",
  item_price_base_currency: "",
  item_price_converted_currency: "",
  item_category: "",
  images: [""],
  is_public: true,
};

const emptyOrder = {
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
};

const emptyInventory = {
  item_name: "",
  quantity: 0,
  price: "",
  category: "",
};

// ─── ADMIN PANEL ──────────────────────────────────────────

function AdminPanel() {
  const dispatch = useDispatch();
  const { items: designs, loading: designsLoading } = useSelector((s) => s.designs);
  const { items: orders, loading: ordersLoading } = useSelector((s) => s.orders);
  const { items: inventory, loading: inventoryLoading } = useSelector((s) => s.inventory);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(""); // "design" | "order" | "inventory"
  const [modalMode, setModalMode] = useState("add"); // "add" | "edit"
  const [editId, setEditId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, type: "", id: null });
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [designForm, setDesignForm] = useState(emptyDesign);
  const [orderForm, setOrderForm] = useState(emptyOrder);
  const [inventoryForm, setInventoryForm] = useState(emptyInventory);

  useEffect(() => {
    dispatch(getDesignsThunk());
    dispatch(getOrdersThunk());
    dispatch(getInventoryThunk());
  }, [dispatch]);

  // ─── OPEN MODALS ────────────────────────────────────────

  const openAdd = (type) => {
    setModalType(type);
    setModalMode("add");
    setEditId(null);
    if (type === "design") setDesignForm(emptyDesign);
    if (type === "order") setOrderForm(emptyOrder);
    if (type === "inventory") setInventoryForm(emptyInventory);
    setModalOpen(true);
  };

  const openEdit = (type, item) => {
    setModalType(type);
    setModalMode("edit");
    setEditId(item.$id);
    if (type === "design") {
      setDesignForm({
        item_name: item.item_name || "",
        item_price_base_currency: item.item_price_base_currency || "",
        item_price_converted_currency: item.item_price_converted_currency || "",
        item_category: item.item_category || "",
        images: item.images?.length ? item.images : [""],
        is_public: item.is_public ?? true,
      });
    }
    if (type === "order") {
      setOrderForm({
        customer: item.customer || "",
        return_customer: item.return_customer || false,
        item_sold: item.item_sold || "",
        item_price: item.item_price || "",
        item_cost: item.item_cost || "",
        supplier: item.supplier || "",
        sold_from: item.sold_from || "",
        sold_date: item.sold_date || "",
        description: item.description || "",
        status: item.status || "in_progress",
      });
    }
    if (type === "inventory") {
      setInventoryForm({
        item_name: item.item_name || "",
        quantity: item.quantity ?? 0,
        price: item.price || "",
        category: item.category || "",
      });
    }
    setModalOpen(true);
  };

  // ─── SUBMIT ─────────────────────────────────────────────

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      if (modalType === "design") {
        const data = { ...designForm, images: designForm.images.filter((u) => u.trim()) };
        if (modalMode === "add") await dispatch(addDesignThunk(data)).unwrap();
        // designs don't have update — delete + re-add
      }
      if (modalType === "order") {
        if (modalMode === "add") await dispatch(addOrderThunk(orderForm)).unwrap();
        else await dispatch(editOrderThunk({ documentId: editId, data: orderForm })).unwrap();
      }
      if (modalType === "inventory") {
        const data = { ...inventoryForm, quantity: Number(inventoryForm.quantity) };
        if (modalMode === "add") await dispatch(addInventoryThunk(data)).unwrap();
        else await dispatch(editInventoryThunk({ documentId: editId, data })).unwrap();
      }
    } finally {
      setSubmitting(false);
      setModalOpen(false);
    }
  };

  // ─── DELETE ─────────────────────────────────────────────

  const handleDelete = async () => {
    const { type, id } = deleteConfirm;
    if (type === "design") await dispatch(removeDesignThunk(id));
    if (type === "order") await dispatch(removeOrderThunk(id));
    if (type === "inventory") await dispatch(removeInventoryThunk(id));
    setDeleteConfirm({ open: false, type: "", id: null });
  };

  // ─── HELPERS ────────────────────────────────────────────

  const statusColor = { completed: "success", in_progress: "warning", cancelled: "failure" };

  const addImageField = () => setDesignForm((p) => ({ ...p, images: [...p.images, ""] }));
  const updateImage = (idx, val) =>
    setDesignForm((p) => ({ ...p, images: p.images.map((v, i) => (i === idx ? val : v)) }));
  const removeImage = (idx) =>
    setDesignForm((p) => ({ ...p, images: p.images.filter((_, i) => i !== idx) }));

  // ─── RENDER ─────────────────────────────────────────────

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-gray-800">
      <NavBar />
      <div className="p-5">
        <h1 className="mb-5 text-2xl font-semibold text-gray-600 dark:text-gray-300">
          Admin Dashboard
        </h1>

        <Tabs aria-label="Admin tabs" variant="underline">
          {/* ── DESIGNS TAB ─────────────────────────────── */}
          <Tabs.Item active title="Designs" icon={FaPaintBrush}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-700 dark:text-gray-200">
                All Designs ({designs.length})
              </h2>
              <Button size="sm" onClick={() => openAdd("design")}>
                <HiPlus className="mr-1" /> Add Design
              </Button>
            </div>
            {designsLoading ? (
              <div className="flex justify-center py-10"><Spinner size="xl" /></div>
            ) : (
              <div className="overflow-x-auto">
                <Table hoverable>
                  <Table.Head>
                    <Table.HeadCell>Name</Table.HeadCell>
                    <Table.HeadCell>Price (USD)</Table.HeadCell>
                    <Table.HeadCell>Price (ZWG)</Table.HeadCell>
                    <Table.HeadCell>Category</Table.HeadCell>
                    <Table.HeadCell>Public</Table.HeadCell>
                    <Table.HeadCell>Actions</Table.HeadCell>
                  </Table.Head>
                  <Table.Body className="divide-y">
                    {designs.map((d) => (
                      <Table.Row key={d.$id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                        <Table.Cell className="font-medium text-gray-900 dark:text-white">{d.item_name}</Table.Cell>
                        <Table.Cell>{d.item_price_base_currency}</Table.Cell>
                        <Table.Cell>{d.item_price_converted_currency}</Table.Cell>
                        <Table.Cell>{d.item_category}</Table.Cell>
                        <Table.Cell>
                          <Badge color={d.is_public ? "success" : "gray"}>{d.is_public ? "Yes" : "No"}</Badge>
                        </Table.Cell>
                        <Table.Cell>
                          <div className="flex gap-2">
                            <Button size="xs" color="blue" onClick={() => openEdit("design", d)}>
                              <HiPencil />
                            </Button>
                            <Button size="xs" color="failure" onClick={() => setDeleteConfirm({ open: true, type: "design", id: d.$id })}>
                              <HiTrash />
                            </Button>
                          </div>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table>
              </div>
            )}
          </Tabs.Item>

          {/* ── ORDERS TAB ──────────────────────────────── */}
          <Tabs.Item title="Orders" icon={FaShoppingCart}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-700 dark:text-gray-200">
                All Orders ({orders.length})
              </h2>
              <Button size="sm" onClick={() => openAdd("order")}>
                <HiPlus className="mr-1" /> Add Order
              </Button>
            </div>
            {ordersLoading ? (
              <div className="flex justify-center py-10"><Spinner size="xl" /></div>
            ) : (
              <div className="overflow-x-auto">
                <Table hoverable>
                  <Table.Head>
                    <Table.HeadCell>Customer</Table.HeadCell>
                    <Table.HeadCell>Item</Table.HeadCell>
                    <Table.HeadCell>Price</Table.HeadCell>
                    <Table.HeadCell>Date</Table.HeadCell>
                    <Table.HeadCell>Status</Table.HeadCell>
                    <Table.HeadCell>Actions</Table.HeadCell>
                  </Table.Head>
                  <Table.Body className="divide-y">
                    {orders.map((o) => (
                      <Table.Row key={o.$id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                        <Table.Cell className="font-medium text-gray-900 dark:text-white">{o.customer}</Table.Cell>
                        <Table.Cell>{o.item_sold}</Table.Cell>
                        <Table.Cell>{o.item_price}</Table.Cell>
                        <Table.Cell>{o.sold_date}</Table.Cell>
                        <Table.Cell>
                          <Badge color={statusColor[o.status] || "info"}>{o.status?.replace("_", " ")}</Badge>
                        </Table.Cell>
                        <Table.Cell>
                          <div className="flex gap-2">
                            <Button size="xs" color="blue" onClick={() => openEdit("order", o)}>
                              <HiPencil />
                            </Button>
                            <Button size="xs" color="failure" onClick={() => setDeleteConfirm({ open: true, type: "order", id: o.$id })}>
                              <HiTrash />
                            </Button>
                          </div>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table>
              </div>
            )}
          </Tabs.Item>

          {/* ── INVENTORY TAB ──────────────────────────── */}
          <Tabs.Item title="Inventory" icon={FaBoxOpen}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-700 dark:text-gray-200">
                Inventory Items ({inventory.length})
              </h2>
              <Button size="sm" onClick={() => openAdd("inventory")}>
                <HiPlus className="mr-1" /> Add Item
              </Button>
            </div>
            {inventoryLoading ? (
              <div className="flex justify-center py-10"><Spinner size="xl" /></div>
            ) : (
              <div className="overflow-x-auto">
                <Table hoverable>
                  <Table.Head>
                    <Table.HeadCell>Item Name</Table.HeadCell>
                    <Table.HeadCell>Quantity</Table.HeadCell>
                    <Table.HeadCell>Price</Table.HeadCell>
                    <Table.HeadCell>Category</Table.HeadCell>
                    <Table.HeadCell>Actions</Table.HeadCell>
                  </Table.Head>
                  <Table.Body className="divide-y">
                    {inventory.map((item) => (
                      <Table.Row key={item.$id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                        <Table.Cell className="font-medium text-gray-900 dark:text-white">{item.item_name}</Table.Cell>
                        <Table.Cell>{item.quantity}</Table.Cell>
                        <Table.Cell>{item.price}</Table.Cell>
                        <Table.Cell>{item.category}</Table.Cell>
                        <Table.Cell>
                          <div className="flex gap-2">
                            <Button size="xs" color="blue" onClick={() => openEdit("inventory", item)}>
                              <HiPencil />
                            </Button>
                            <Button size="xs" color="failure" onClick={() => setDeleteConfirm({ open: true, type: "inventory", id: item.$id })}>
                              <HiTrash />
                            </Button>
                          </div>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table>
              </div>
            )}
          </Tabs.Item>
        </Tabs>
      </div>

      {/* ── ADD / EDIT MODAL ──────────────────────────────── */}
      <Modal show={modalOpen} size="xl" dismissible popup onClose={() => setModalOpen(false)}>
        <Modal.Header />
        <Modal.Body>
          <h3 className="mb-4 text-xl font-bold text-gray-700 dark:text-gray-200">
            {modalMode === "add" ? "Add" : "Edit"}{" "}
            {modalType === "design" ? "Design" : modalType === "order" ? "Order" : "Inventory Item"}
          </h3>

          {/* DESIGN FORM */}
          {modalType === "design" && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="d_name" value="Design Name" />
                <TextInput id="d_name" value={designForm.item_name} onChange={(e) => setDesignForm((p) => ({ ...p, item_name: e.target.value }))} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="d_usd" value="Price (USD)" />
                  <TextInput id="d_usd" placeholder="$10" value={designForm.item_price_base_currency} onChange={(e) => setDesignForm((p) => ({ ...p, item_price_base_currency: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="d_zwg" value="Price (ZWG)" />
                  <TextInput id="d_zwg" placeholder="ZWG200" value={designForm.item_price_converted_currency} onChange={(e) => setDesignForm((p) => ({ ...p, item_price_converted_currency: e.target.value }))} />
                </div>
              </div>
              <div>
                <Label htmlFor="d_cat" value="Category" />
                <TextInput id="d_cat" placeholder="menswear, shirt" value={designForm.item_category} onChange={(e) => setDesignForm((p) => ({ ...p, item_category: e.target.value }))} />
              </div>
              <div>
                <Label value="Image URLs" />
                {designForm.images.map((url, i) => (
                  <div key={i} className="mb-2 flex gap-2">
                    <TextInput className="flex-1" placeholder="https://..." value={url} onChange={(e) => updateImage(i, e.target.value)} />
                    {designForm.images.length > 1 && (
                      <Button size="xs" color="failure" onClick={() => removeImage(i)}>
                        <HiTrash />
                      </Button>
                    )}
                  </div>
                ))}
                <Button size="xs" color="gray" onClick={addImageField}>
                  <HiPlus className="mr-1" /> Add Image
                </Button>
              </div>
            </div>
          )}

          {/* ORDER FORM */}
          {modalType === "order" && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="o_cust" value="Customer Name" />
                <TextInput id="o_cust" value={orderForm.customer} onChange={(e) => setOrderForm((p) => ({ ...p, customer: e.target.value }))} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="o_item" value="Item Sold" />
                  <TextInput id="o_item" value={orderForm.item_sold} onChange={(e) => setOrderForm((p) => ({ ...p, item_sold: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="o_price" value="Sold Price" />
                  <TextInput id="o_price" value={orderForm.item_price} onChange={(e) => setOrderForm((p) => ({ ...p, item_price: e.target.value }))} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="o_cost" value="Item Cost" />
                  <TextInput id="o_cost" value={orderForm.item_cost} onChange={(e) => setOrderForm((p) => ({ ...p, item_cost: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="o_supplier" value="Supplier" />
                  <TextInput id="o_supplier" value={orderForm.supplier} onChange={(e) => setOrderForm((p) => ({ ...p, supplier: e.target.value }))} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="o_from" value="Sold From" />
                  <TextInput id="o_from" value={orderForm.sold_from} onChange={(e) => setOrderForm((p) => ({ ...p, sold_from: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="o_date" value="Sale Date" />
                  <TextInput id="o_date" type="date" value={orderForm.sold_date} onChange={(e) => setOrderForm((p) => ({ ...p, sold_date: e.target.value }))} />
                </div>
              </div>
              <div>
                <Label htmlFor="o_desc" value="Description" />
                <Textarea id="o_desc" rows={3} value={orderForm.description} onChange={(e) => setOrderForm((p) => ({ ...p, description: e.target.value }))} />
              </div>
              <div>
                <Label htmlFor="o_status" value="Status" />
                <Select id="o_status" value={orderForm.status} onChange={(e) => setOrderForm((p) => ({ ...p, status: e.target.value }))}>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </Select>
              </div>
            </div>
          )}

          {/* INVENTORY FORM */}
          {modalType === "inventory" && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="i_name" value="Item Name" />
                <TextInput id="i_name" value={inventoryForm.item_name} onChange={(e) => setInventoryForm((p) => ({ ...p, item_name: e.target.value }))} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="i_qty" value="Quantity" />
                  <TextInput id="i_qty" type="number" value={inventoryForm.quantity} onChange={(e) => setInventoryForm((p) => ({ ...p, quantity: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="i_price" value="Price" />
                  <TextInput id="i_price" placeholder="$10.00" value={inventoryForm.price} onChange={(e) => setInventoryForm((p) => ({ ...p, price: e.target.value }))} />
                </div>
              </div>
              <div>
                <Label htmlFor="i_cat" value="Category" />
                <Select id="i_cat" value={inventoryForm.category} onChange={(e) => setInventoryForm((p) => ({ ...p, category: e.target.value }))}>
                  <option value="">Select category</option>
                  <option value="Shirts">Shirts</option>
                  <option value="Hoodies">Hoodies</option>
                  <option value="Pants">Pants</option>
                  <option value="Footwear">Footwear</option>
                  <option value="Sweaters">Sweaters</option>
                  <option value="Raw Materials">Raw Materials</option>
                </Select>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <Button color="gray" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={submitting}>
              {submitting ? <Spinner size="sm" className="mr-2" /> : null}
              {modalMode === "add" ? "Create" : "Save Changes"}
            </Button>
          </div>
        </Modal.Body>
      </Modal>

      {/* ── DELETE CONFIRM MODAL ─────────────────────────── */}
      <Modal show={deleteConfirm.open} size="md" popup dismissible onClose={() => setDeleteConfirm({ open: false, type: "", id: null })}>
        <Modal.Header />
        <Modal.Body>
          <div className="text-center">
            <HiOutlineExclamationCircle className="mx-auto mb-4 size-14 text-gray-400 dark:text-gray-200" />
            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
              Are you sure you want to delete this {deleteConfirm.type}?
            </h3>
            <div className="flex justify-center gap-4">
              <Button color="failure" onClick={handleDelete}>Yes, delete</Button>
              <Button color="gray" onClick={() => setDeleteConfirm({ open: false, type: "", id: null })}>Cancel</Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </main>
  );
}

export default AdminPanel;
