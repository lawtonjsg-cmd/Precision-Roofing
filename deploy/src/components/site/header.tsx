"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { headerNav, type NavItem } from "@/data/nav";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const linkBase =
  "inline-flex min-h-11 items-center rounded-xs px-2 text-[0.9375rem] font-medium whitespace-nowrap xl:px-3 text-on-navy/85 transition-colors duration-(--duration-micro) hover:text-on-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki";

const activeLink = "text-on-navy underline decoration-khaki decoration-2 underline-offset-8";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Re-render when the page scrolls past the top. */
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const readScrolled = () => window.scrollY > 24;
const serverScrolled = () => false;

/** The desktop navigation list. Supports dropdown items (`kind: "menu"`) should one return. */
function NavGroup({ items, label, className }: { items: NavItem[]; label: string; className?: string }) {
  const pathname = usePathname();
  return (
    <NavigationMenu viewport={false} className={cn("hidden lg:flex", className)} aria-label={label}>
      <NavigationMenuList className="gap-1 xl:gap-2">
        {items.map((item) =>
          item.kind === "link" ? (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink asChild className={cn(linkBase, "p-0 px-2 xl:px-3 hover:bg-transparent focus:bg-transparent data-active:bg-transparent")}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined} className={cn(isActive(pathname, item.href) && activeLink)}>
                  {item.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuTrigger
                className={cn(
                  linkBase,
                  "h-auto rounded-xs bg-transparent hover:bg-transparent focus:bg-transparent data-open:bg-transparent data-open:text-on-navy data-popup-open:bg-transparent focus-visible:ring-0",
                  isActive(pathname, item.href) && activeLink,
                )}
              >
                {item.label}
              </NavigationMenuTrigger>
              <NavigationMenuContent className="min-w-[15rem] rounded-xs! md:w-max bg-navy-700! p-2 text-on-navy shadow-none! ring-0! group-data-[viewport=false]/navigation-menu:mt-0 group-data-[viewport=false]/navigation-menu:rounded-xs">
                <ul className="grid gap-0.5">
                  {item.items.map((sub) => (
                    <li key={sub.href}>
                      <NavigationMenuLink asChild className="rounded-xs p-0 hover:bg-navy-600 focus:bg-navy-600 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-khaki">
                        <Link href={sub.href} className="block px-3 py-2.5 text-small font-medium whitespace-nowrap text-on-navy" aria-current={isActive(pathname, sub.href) ? "page" : undefined}>
                          {sub.label}
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ),
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

/**
 * Site header: the logo on the left (also the home link) and four links on
 * the right; nothing in between. On interior pages it is a sticky solid navy
 * bar. On the homepage it floats over the cinematic hero: fixed, a light navy
 * tint at the top of the page (the hero's own dim keeps the white navigation
 * readable), turning solid navy once the visitor scrolls. On phones the four
 * links open in a sheet; the fixed call bar carries the call and inspection
 * actions.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/";
  const scrolled = useSyncExternalStore(subscribeScroll, readScrolled, serverScrolled);

  return (
    <header
      className={cn(
        "theme-navy inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-(--duration-panel) ease-(--ease-standard) motion-reduce:transition-none",
        overHero ? "fixed" : "sticky",
        overHero && !scrolled ? "border-transparent bg-navy/15" : "bg-navy",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo priority />

        <div className="flex items-center">
          <NavGroup items={headerNav} label="Main" />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button type="button" className={cn(linkBase, "lg:hidden px-2")} aria-label="Open menu">
                <Menu className="size-6" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="theme-navy w-[min(100vw,24rem)] gap-0 overflow-y-auto border-l-0 bg-navy-deep p-0 text-on-navy shadow-sheet sm:max-w-md" showCloseButton>
              <SheetTitle className="font-display px-6 pt-6 text-h4 text-on-navy">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="px-2 pt-4 pb-6">
                <ul className="grid">
                  {headerNav.map((item) => (
                    <li key={item.href} className="rule-top first:border-t-0">
                      <SheetClose asChild>
                        <Link
                          href={item.href}
                          className="block px-4 py-3.5 text-h4 font-medium text-on-navy focus-visible:outline-2 focus-visible:outline-khaki"
                          aria-current={isActive(pathname, item.href) ? "page" : undefined}
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                      {item.kind === "menu" ? (
                        <ul className="grid pb-2">
                          {item.items.map((sub) => (
                            <li key={sub.href}>
                              <SheetClose asChild>
                                <Link href={sub.href} className="block min-h-11 px-4 py-2 pl-8 text-small text-on-navy-muted hover:text-on-navy focus-visible:outline-2 focus-visible:outline-khaki" aria-current={isActive(pathname, sub.href) ? "page" : undefined}>
                                  {sub.label}
                                </Link>
                              </SheetClose>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
