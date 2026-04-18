import Spinner from "./Spinner";

 export default function ProtectedRoute({ user, loading, children }) {
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" />;
  return children;
}