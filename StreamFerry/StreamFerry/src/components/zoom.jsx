import axios from "axios"

export async function getZoomStream(downloadUrl, accessToken) {

  const res = await axios.get(downloadUrl, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!res.ok) throw new Error("Zoom download failed");

  const blob = await res.blob();

  return {
    stream: blob,
    size: blob.size
  };
}


