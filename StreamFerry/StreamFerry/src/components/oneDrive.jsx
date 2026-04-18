

export async function oneDriveupload({ uploadUrl, stream, size }) {

  const chunkSize = 5 * 1024 * 1024; // 5MB
  let offset = 0;

  while (offset < size) {

    const chunk = stream.slice(offset, offset + chunkSize);
    const end = offset + chunk.size - 1;

    const res = await fetch(uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Range": `bytes ${offset}-${end}/${size}`
      },
      body: chunk
    });

    if (![200,201,202].includes(res.status)) {
      throw new Error("OneDrive upload failed");
    }

    offset += chunkSize;

    console.log(`Uploaded ${Math.round(offset/size*100)}%`);
  }

  return true;
}
