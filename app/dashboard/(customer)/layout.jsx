import RequireAuth from "@/components/RequireAuth";

export default function CustomerLayout({ children }) {
  return <RequireAuth roles={["customer"]}>{children}</RequireAuth>;
}