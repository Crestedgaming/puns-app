import { usePathname } from "next/navigation";

export default function NavLink() {
  usePathname();

  return null;
}

export function useIsActive(path: string) {
  const pathname = usePathname();
  return pathname === path;
}