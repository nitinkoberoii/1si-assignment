import mongoose from "mongoose";

const EMIPlanSchema = new mongoose.Schema(
  {
    productSlug: { type: String, required: true, lowercase: true, index: true },
    variantKey: { type: String, required: true, trim: true },
    monthlyPayment: { type: Number, required: true, min: 0 },
    tenure: { type: Number, required: true, min: 1 },
    interestRate: { type: Number, required: true, min: 0 },
    cashback: { type: String, default: null },
  },
  { timestamps: true }
);

EMIPlanSchema.index({ productSlug: 1, variantKey: 1 });

export default mongoose.model("EMIPlan", EMIPlanSchema);
