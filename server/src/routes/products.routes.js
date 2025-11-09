import { Router } from "express";
import {
  listProducts,
  getProductBySlug,
  getProductEMIPlans,
} from "../controllers/products.controller.js";

const router = Router();

router.get("/", listProducts);
router.get("/:slug", getProductBySlug);
router.get("/:slug/emiplans", getProductEMIPlans);

export default router;
