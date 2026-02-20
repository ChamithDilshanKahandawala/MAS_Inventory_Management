import { Router, Request, Response } from 'express';
import { getDB } from '../../db/client';
import { ProductDocument, ProductResponse, NewProduct, COLLECTION } from '../../db/schema';

const router = Router();

// Helper: converts a MongoDB document to the API response shape
function toResponse(doc: ProductDocument, includebuying: boolean): ProductResponse {
  const response: ProductResponse = {
    id: doc._id!.toString(),
    name: doc.name,
    sku: doc.sku,
    sellingPrice: doc.sellingPrice,
    stock: doc.stock,
    updatedAt: doc.updatedAt.toISOString(),
  };
  if (includebuying) {
    response.buyingPrice = doc.buyingPrice;
  }
  return response;
}

// GET /api/products
// Returns all products sorted by newest first.
// 'staff' role → buying_price is hidden.
router.get('/', async (req: Request, res: Response) => {
  try {
    const role = req.headers['x-user-role'] as string;
    const isAdmin = role === 'admin';

    const db = getDB();
    const docs = await db
      .collection<ProductDocument>(COLLECTION)
      .find()
      .sort({ updatedAt: -1 })
      .toArray();

    const result = docs.map((doc) => toResponse(doc, isAdmin));
    return res.json(result);
  } catch (error) {
    console.error('GET /api/products error:', error);
    return res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// POST /api/products
// Admins only. Creates a new product.
router.post('/', async (req: Request, res: Response) => {
  try {
    const role = req.headers['x-user-role'] as string;

    if (role !== 'admin') {
      return res.status(403).json({ error: 'Only admins can add products' });
    }

    const { name, sku, buyingPrice, sellingPrice, stock } = req.body as NewProduct;

    if (!name || !sku || buyingPrice == null || sellingPrice == null) {
      return res.status(400).json({ error: 'Missing required fields: name, sku, buyingPrice, sellingPrice' });
    }

    const db = getDB();

    // Check for duplicate SKU
    const existing = await db.collection(COLLECTION).findOne({ sku });
    if (existing) {
      return res.status(409).json({ error: `SKU "${sku}" already exists` });
    }

    const newProduct: ProductDocument = {
      name,
      sku,
      buyingPrice,
      sellingPrice,
      stock: stock ?? 0,
      updatedAt: new Date(),
    };

    const result = await db.collection<ProductDocument>(COLLECTION).insertOne(newProduct);
    const inserted = { ...newProduct, _id: result.insertedId };

    return res.status(201).json(toResponse(inserted, true));
  } catch (error) {
    console.error('POST /api/products error:', error);
    return res.status(500).json({ error: 'Failed to create product' });
  }
});

export default router;
