import "dotenv/config";
import { connectDB } from "../db/connect.js";
import Product from "../models/Product.js";
import EMIPlan from "../models/EMIPlan.js";

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await Product.deleteMany({});
    await EMIPlan.deleteMany({});
    console.log("🧹 Collections cleared");
    process.exit(0);
  } catch (err) {
    console.error("❌ Reset error:", err);
    process.exit(1);
  }
})();
