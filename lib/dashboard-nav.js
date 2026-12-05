import {
  FaChartPie, FaClipboardList, FaHeart, FaUserCircle, FaPlusSquare,
  FaBoxes, FaReceipt, FaUsers, FaListAlt,
} from "react-icons/fa";

export const NAV = {
  customer: [
    { href: "/dashboard", label: "Overview", icon: FaChartPie },
    { href: "/dashboard/my-rentals", label: "My Rentals", icon: FaClipboardList },
    { href: "/dashboard/favorites", label: "Favorites", icon: FaHeart },
    { href: "/dashboard/profile", label: "Profile", icon: FaUserCircle },
  ],
  owner: [
    { href: "/dashboard", label: "Overview", icon: FaChartPie },
    { href: "/dashboard/add-equipment", label: "Add Equipment", icon: FaPlusSquare },
    { href: "/dashboard/my-equipment", label: "My Equipment", icon: FaBoxes },
    { href: "/dashboard/equipment-rentals", label: "My Equipment Rental", icon: FaReceipt },
    { href: "/dashboard/profile", label: "My Profile", icon: FaUserCircle },
  ],
  admin: [
    { href: "/dashboard", label: "Overview", icon: FaChartPie },
    { href: "/dashboard/users", label: "All Users", icon: FaUsers },
    { href: "/dashboard/all-equipment", label: "All Equipment", icon: FaBoxes },
    { href: "/dashboard/all-rentals", label: "All Rentals", icon: FaListAlt },
    { href: "/dashboard/profile", label: "My Profile", icon: FaUserCircle },
  ],
};