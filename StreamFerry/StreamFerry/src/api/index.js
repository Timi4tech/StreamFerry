import axios from "axios";

const API_BASE = import.meta.env.VITE_BACKEND_URL;

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // important for session cookies
});

// Auth
export const loginUser = (data) => api.post("/api/auth/login", data);
export const logoutUser = () => api.post("/api/auth/logout");
export const getCurrentUser = () => api.get("/api/authme");
export const getGoogleDriveSession = () => api.get("/google/connectogoogledrive");
export const getOneDriveSession = () => api.get("/onedrive/connectonedrive");
export const getoneDriveFolders = () => api.get("/onedrive/oneDriveFolders");
export const getCsfrToken =()=>api.get("/api/csrf-token")
export const getZoomAuth = ()=>api.get("/zoom/auth")
export const oneDriveRecordingsSync =  (payload)=>api.post("/onedrive/oneDriveRecordingsSync",payload)
export const googleDriveSyncRecordings =  (payload)=> api.post("/google/googleDriveSyncRecordings",payload)
export const getOneDriveUploadSession = (payload)=>api.post("/onedrive/UploadSession",payload)
// Payments
export const createPaystackTransaction = (amount) =>
  api.post("/api/paystack/init", { amount });