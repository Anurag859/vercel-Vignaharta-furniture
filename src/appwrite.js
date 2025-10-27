import { Client, Databases, ID } from "appwrite";

const client = new Client();

client
  .setEndpoint(process.env.REACT_APP_APPWRITE_ENDPOINT)
  .setProject(process.env.REACT_APP_APPWRITE_PROJECT_ID);

export const databases = new Databases(client);
export const APPWRITE_DATABASE_ID = process.env.REACT_APP_APPWRITE_DATABASE_ID;
export const APPWRITE_COLLECTION_ID = process.env.REACT_APP_APPWRITE_COLLECTION_ID;
export { ID };
