import { ObjectId } from 'mongodb';

// MongoDB document shape stored in the 'products' collection
export interface ProductDocument {
  _id?: ObjectId;
  name: string;
  sku: string;
  buyingPrice: number;
  sellingPrice: number;
  stock: number;
  updatedAt: Date;
}

// What the API accepts when creating a product
export type NewProduct = Omit<ProductDocument, '_id' | 'updatedAt'>;

// What we send back to the client (id as string instead of ObjectId)
export interface ProductResponse {
  id: string;
  name: string;
  sku: string;
  buyingPrice?: number; // omitted for 'staff' role
  sellingPrice: number;
  stock: number;
  updatedAt: string;
}

export const COLLECTION = 'products';
