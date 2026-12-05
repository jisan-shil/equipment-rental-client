import RequireAuth from "@/components/RequireAuth";

export default function ManageLayout({ children }) {
  return <RequireAuth roles={["owner", "admin"]}>{children}</RequireAuth>;
}