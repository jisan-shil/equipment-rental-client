import {
  FaHardHat, FaCamera, FaTruck, FaTractor, FaLaptop, FaGlassCheers,
} from "react-icons/fa";

export const CATEGORIES = [
  { name: "Construction Equipment", icon: FaHardHat },
  { name: "Photography Equipment", icon: FaCamera },
  { name: "Vehicles & Transportation", icon: FaTruck },
  { name: "Agriculture Equipment", icon: FaTractor },
  { name: "Electronics", icon: FaLaptop },
  { name: "Event Equipment", icon: FaGlassCheers },
];

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);
export const RENTAL_TYPES = ["Daily", "Weekly", "Monthly"];
export const UNIT = { Daily: "day", Weekly: "week", Monthly: "month" };