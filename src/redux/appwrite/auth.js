import { Client, Account, Databases, Storage, ID, Query } from "appwrite";

const client = new Client();
client.setEndpoint(process.env.REACT_APP_APPWRITE_ENDPOINT);
client.setProject(process.env.REACT_APP_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export { ID, Query };
