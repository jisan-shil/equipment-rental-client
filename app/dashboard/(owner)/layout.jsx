import RequireAuth from "@/components/RequireAuth";

export default function OwnerLayout({ children }) {
  return <RequireAuth roles={["owner"]}>{children}</RequireAuth>;
}