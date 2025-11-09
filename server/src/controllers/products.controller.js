import createError from "http-errors";
import Product from "../models/Product.js";
import EMIPlan from "../models/EMIPlan.js";

/**
 * GET /api/products
 * Supports ?limit= & ?page=
 * Returns lightweight list for cards
 */
export async function listProducts(req, res, next) {
  try {
    const limit = Math.min(parseInt(req.query.limit || "20", 10), 50);
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Product.find({}, { name: 1, slug: 1, image: 1, variants: 1 })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(),
    ]);

    const mapped = items.map((p) => {
      const basePrice = Math.min(...(p.variants || []).map((v) => v.price));
      return { ...p, basePrice };
    });

    res.json({
      page,
      limit,
      total,
      items: mapped,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/products/:slug
 * Full product details (without EMI plans)
 */
export async function getProductBySlug(req, res, next) {
  try {
    const { slug } = req.params;
    const product = await Product.findOne({ slug }).lean();
    if (!product) throw createError(404, "Product not found");

    res.json(product);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/products/:slug/emiplans?variant=128GB
 * Returns EMI plans for a product; optionally filter by variantKey
 */
export async function getProductEMIPlans(req, res, next) {
  try {
    const { slug } = req.params;
    const { variant } = req.query;

    const product = await Product.findOne({ slug }, { slug: 1 }).lean();
    if (!product) throw createError(404, "Product not found");

    const match = { productSlug: slug };
    if (variant) match.variantKey = variant;

    const plans = await EMIPlan.find(match, {
      productSlug: 0,
      updatedAt: 0,
      __v: 0,
    })
      .sort({ tenure: 1 })
      .lean();

    res.json(plans);
  } catch (err) {
    next(err);
  }
}
