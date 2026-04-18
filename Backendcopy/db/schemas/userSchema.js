const  mongoose = require ( "mongoose")
const  { AUTH_PROVIDERS, PLANS } =  require ( "./enums.js");

const userSchema = new mongoose.Schema(
  {
    isDeleted: {
      type: Boolean,
      default: false,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    name: {
      type: String,
      trim: true,
    },

    authProvider: {
      type: String,
      enum: AUTH_PROVIDERS,
      required: true,
    },

    providerUserId: {
      type: String,
      required: true,
    },

    plan: {
      type: String,
      enum: PLANS,
      default: "free",
    },

    planExpiresAt: {
      type: Date,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);



module.exports = mongoose.model("User", userSchema);