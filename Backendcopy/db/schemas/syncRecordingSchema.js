const mongoose = require ("mongoose")
const { STORAGE_PROVIDERS } = require ( "./enums.js");

const syncedRecordingSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    storageProvider: {
      type: String,
      enum: STORAGE_PROVIDERS,
      required: true,
    },

    zoomFileId: {
      type: String,
      required: true,
    },

    zoomFileName: String,

    zoomUuid: {
      type: String,
      required: true,
    },

    zoomTopic: String,

    recordingDate: Date,

    driveFileId: String,

    driveWebLink: String,

    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
    },

    errorMessage: String,
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

// ✅ Unique constraint
syncedRecordingSchema.index(
  { zoomFileId: 1, storageProvider: 1 },
  { unique: true }
);


module.exports = mongoose.model("SyncedRecording", syncedRecordingSchema);