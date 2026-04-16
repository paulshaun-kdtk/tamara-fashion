import { databases, ID, Query } from "./auth";

const DATABASE_ID = process.env.REACT_APP_APPWRITE_DATABASE_ID;
const DESIGNS_COLLECTION = process.env.REACT_APP_APPWRITE_DESIGNS_COLLECTION_ID;
const ORDERS_COLLECTION = process.env.REACT_APP_APPWRITE_ORDERS_COLLECTION_ID;
const INVENTORY_COLLECTION = process.env.REACT_APP_APPWRITE_INVENTORY_COLLECTION_ID;

// ─── DESIGNS ───────────────────────────────────────────────

export async function fetchDesigns() {
  const response = await databases.listDocuments(DATABASE_ID, DESIGNS_COLLECTION, [
    Query.orderDesc("$createdAt"),
    Query.limit(50),
  ]);
  return response.documents;
}

export async function createDesign(data) {
  return await databases.createDocument(DATABASE_ID, DESIGNS_COLLECTION, ID.unique(), data);
}

export async function deleteDesign(documentId) {
  return await databases.deleteDocument(DATABASE_ID, DESIGNS_COLLECTION, documentId);
}

// ─── ORDERS ────────────────────────────────────────────────

export async function fetchOrders() {
  const response = await databases.listDocuments(DATABASE_ID, ORDERS_COLLECTION, [
    Query.orderDesc("$createdAt"),
    Query.limit(100),
  ]);
  return response.documents;
}

export async function createOrder(data) {
  return await databases.createDocument(DATABASE_ID, ORDERS_COLLECTION, ID.unique(), data);
}

export async function updateOrder(documentId, data) {
  return await databases.updateDocument(DATABASE_ID, ORDERS_COLLECTION, documentId, data);
}

export async function deleteOrder(documentId) {
  return await databases.deleteDocument(DATABASE_ID, ORDERS_COLLECTION, documentId);
}

// ─── INVENTORY ─────────────────────────────────────────────

export async function fetchInventory() {
  const response = await databases.listDocuments(DATABASE_ID, INVENTORY_COLLECTION, [
    Query.orderDesc("$createdAt"),
    Query.limit(100),
  ]);
  return response.documents;
}

export async function createInventoryItem(data) {
  return await databases.createDocument(DATABASE_ID, INVENTORY_COLLECTION, ID.unique(), data);
}

export async function updateInventoryItem(documentId, data) {
  return await databases.updateDocument(DATABASE_ID, INVENTORY_COLLECTION, documentId, data);
}

export async function deleteInventoryItem(documentId) {
  return await databases.deleteDocument(DATABASE_ID, INVENTORY_COLLECTION, documentId);
}
