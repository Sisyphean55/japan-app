'use client'
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { usePathname } from "next/navigation";
import { LoginModal } from "@/components/ui/overrides/login-modal";

export function NavHeader() {
  const pathname = usePathname();
  return (
    <div className="w-full border-b">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-4">

        {/* LINKS */}
        <NavigationMenu>
          <NavigationMenuList>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link className={pathname === "/" ? "bg-muted font-bold" : ""} href="/">Home</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild >
                <Link className={pathname === "/devlog" ? "font-bold" : ""} href="/devlog">Devlog</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild >
                <Link className={pathname === "/search" ? "font-bold" : ""} href="/search">Search</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

          </NavigationMenuList>
        </NavigationMenu>

        {/* LOGIN */}
        <LoginModal />

      </div>
    </div>
  );
}