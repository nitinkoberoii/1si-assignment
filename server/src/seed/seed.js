import "dotenv/config";
import { connectDB } from "../db/connect.js";
import Product from "../models/Product.js";
import EMIPlan from "../models/EMIPlan.js";
import { products, emiPlans } from "./data.js";

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);

    const pCount = await Product.countDocuments();
    const eCount = await EMIPlan.countDocuments();
    if (pCount > 0 || eCount > 0) {
      console.log(
        "ℹ️ Data already present. Use `npm run seed:reset` to reset."
      );
      process.exit(0);
    }

    await Product.insertMany(products);
    await EMIPlan.insertMany(emiPlans);

    console.log("✅ Seed completed");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
})();
