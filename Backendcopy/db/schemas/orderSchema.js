const  mongoose = require  ("mongoose")
const { ORDER_STATUS, PLANS } = require("./enums.js")

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    currency: {
      type: String,
      default: "USD",
    },

    status: {
      type: String,
      enum: ORDER_STATUS,
      default: "pending",
    },

    paymentProvider: {
      type: String,
    },

    paymentRef: {
      type: String,
    },

    plan: {
      type: String,
      enum: PLANS,
      default: "paid",
    },

    planDurationDays: {
      type: Number,
      default: 30,
    },
  },
  {
    timestamps: true,
  }
);

// ✅ Indexes
orderSchema.index({ userId: 1 });
orderSchema.index({ status: 1 });

export default mongoose.model("Order", orderSchema);