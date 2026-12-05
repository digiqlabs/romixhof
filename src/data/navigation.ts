import { featureEnabled } from "../config/site";

export interface NavigationItem { label: string; href: string; feature?: "privateDining" | "reservations" | "onlineOrdering" | "catering" | "gifts"; children?: NavigationItem[] }
const items: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Menus", href: "/menu/", children: [
    { label: "Lunch Menu", href: "/menu/lunch/" }, { label: "Dinner Menu", href: "/menu/dinner/" },
    { label: "Drinks Menu", href: "/menu/drinks/" }, { label: "Dessert Menu", href: "/menu/desserts/" },
  ] },
  { label: "Private Dining", href: "/private-dining/", feature: "privateDining" },
  { label: "Reserve", href: "/reserve/", feature: "reservations" },
  { label: "Order", href: "/order/", children: [
    { label: "Order Online", href: "/order/online/", feature: "onlineOrdering" },
    { label: "Order Catering", href: "/order/catering/", feature: "catering" },
  ] },
  { label: "Gifts", href: "/gifts/", feature: "gifts" },
  { label: "Restaurant", href: "/about/", children: [
    { label: "About", href: "/about/" }, { label: "Contact", href: "/contact/" },
  ] },
  { label: "Gallery", href: "/gallery/" },
];
export const navigation = items.flatMap((item) => {
  const visibleChildren = item.children?.filter((child) => !child.feature || featureEnabled(child.feature));
  if (item.feature && !featureEnabled(item.feature)) return [];
  if (item.children) return visibleChildren?.length ? [{ ...item, children: visibleChildren }] : [];
  return [item];
});
