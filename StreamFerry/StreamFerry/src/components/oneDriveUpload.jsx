import  {getZoomStream } from "./zoom"
import { oneDriveupload } from "./oneDrive";
//import  { getSyncedRecordingIds, markRecordingAsSynced, saveSyncedFile, logsync } from "./api/api"
import  {getOneDriveUploadSession} from "../api"



async function syncOneDriveRecordings({oneDriveFolder, accessToken, selectedZoomRecordings}) {
   
    async function RetryUpload(fn, retries = 3, delay = 2000) {
  try {
    return await fn();
  } catch (err) {

    if (retries <= 0) {
      throw err;
    }

    console.log(`⚠️ Upload failed. Retrying in ${delay / 1000}s...`);

    await new Promise(resolve => setTimeout(resolve, delay));

    return RetryUpload(fn, retries - 1, delay * 2); // exponential backoff
  }
}

  //const syncStarted = new Date();

 // let newCount = 0;
 // let duplicateCount = 0;
  //let errors = null;
  //let status = "success";

  console.log("\n===========================================");
  console.log("📄 Starting OneDrive Sync...");
  console.log("===========================================\n");

  try {

    //const syncedSet = await getSyncedRecordingIds("onedrive");

    //console.log(`Already synced recordings: ${syncedSet.size}`);

    const { driveId, folderId } = oneDriveFolder;

    for (const recording of selectedZoomRecordings) {

      const {  file_name, file_type, download_url } = recording;

     /* if (syncedSet.has(uuid)) {
        console.log(`❌ Duplicate skipped: ${file_name}`);
        duplicateCount++;
        continue;
      }*/


      try {

  //console.log(`⬇️ Downloading & Uploading: ${file_name}`);

  const safeFileName = `${file_name}.${file_type.toLowerCase()}`.replace(/[^\w.-]/g, "_");

  //const driveFile =
   await RetryUpload(async () => {

    // 1️⃣ fresh stream each retry
    const { stream, size } = await getZoomStream(download_url, accessToken);

    // 2️⃣ create fresh upload session each retry
    const uploadUrl = await getOneDriveUploadSession({
      driveId,
      folderId,
      fileName: safeFileName
    });

    // 3️⃣ upload
    return oneDriveupload({ uploadUrl, stream, size });
  });

 // await saveSyncedFile(driveFile, file_type, uuid);
 // await markRecordingAsSynced(uuid);
 // syncedSet.add(uuid);

 // newCount++;
 // console.log(`✓ Uploaded: ${file_name}`);

} catch (fileError) {
  console.error(`✗ Failed: ${file_name}`, fileError.response?.data || fileError.message);
  //errors = fileError.message;
  //status = "partial";
}
    }

   // const syncCompleted = new Date();

   // console.log("\n===========================================");
   // console.log("✅ Sync Completed");
   // console.log(`Uploaded: ${newCount}`);
   // console.log(`Duplicates: ${duplicateCount}`);
   // console.log("===========================================\n");

   // await logsync({
    //  started: syncStarted,
    //  completed: syncCompleted,
    //  newCount,
    //  duplicateCount,
    //  errors,
    //  status
    //});

  } catch (error) {

    console.error("❌ Sync failed:", error.message);

   // await logsync({
    //  started: syncStarted,
     // completed: new Date(),
    //  newCount,
    //  duplicateCount,
    //  errors: error.message,
    //  status: "failed"
   // });

  }
}

export { syncOneDriveRecordings };