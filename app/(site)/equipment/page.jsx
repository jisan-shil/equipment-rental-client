import { Suspense } from "react";
import EquipmentBrowser from "@/components/EquipmentBrowser";

export const metadata = { title: "All Equipment" };

export default function EquipmentPage() {
  return (
    <Suspense fallback={null}>
      <EquipmentBrowser />
    </Suspense>
  );
}