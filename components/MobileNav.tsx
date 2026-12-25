"use client";

import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Footer from "./Footer";

const MobileNav = ({ user }: MobileNavProps) => {
    const pathname = usePathname();

    return (
        // you use [] when you want to provide a specific value
        <section className="w-full max-w-[260px]">
            <Sheet>
                <SheetTrigger>
                    <Image
                        src="/icons/hamburger.svg"
                        width={30}
                        height={30}
                        alt="menu"
                        className="cursor-pointer"
                    />
                </SheetTrigger>

                <SheetContent side="left" className="border-none bg-white">

                    {/* margin bottom of 12 and cursor pointer to make it clickable */}
                    <Link
                        href="/"
                        className="cursor-pointer flex items-center gap-1 px-4"
                    >
                        <Image
                            src="/icons/logo.svg"
                            width={34}
                            height={34}
                            alt="Horizon logo"
                        />

                        {/* this is the text by the logo */}
                        <h1 className="text-26 font-ibm-plex-serif font-bold text-black-1">
                            Horizon
                        </h1>
                    </Link>

                    <div className="mobilenav-sheet">

                        {/* Each individual navigation link closes the sheet */}
                        <nav className="flex h-full flex-col gap-6 pt-16 text-white">
                            {sidebarLinks.map((item) => {

                                // render each clickable sidebar link

                                const isActive =
                                    pathname === item.route ||
                                    pathname.startsWith(`${item.route}/`);

                                return (
                                    // Base UI uses render instead of asChild
                                    // nativeButton is false because Link renders an anchor
                                    <SheetClose
                                        key={item.route}
                                        nativeButton={false}
                                        render={
                                            <Link
                                                href={item.route}
                                                className={cn(
                                                    "mobilenav-sheet_close w-full",
                                                    {
                                                        "bg-bank-gradient": isActive,
                                                    }
                                                )}
                                            />
                                        }
                                    >
                                        {/* this shows the sidebar texts as images instead */}
                                        <Image
                                            src={item.imgURL}
                                            alt={item.label}
                                            width={20}
                                            height={20}
                                            className={cn({
                                                "brightness-[3] invert-0": isActive,
                                            })}
                                        />

                                        {/* cn means class names utility */}
                                        <p
                                            className={cn(
                                                "text-16 font-semibold text-black-2",
                                                {
                                                    "text-white": isActive,
                                                }
                                            )}
                                        >
                                            {item.label}
                                        </p>
                                    </SheetClose>
                                );
                            })}

                            USER
                        </nav>

                        <Footer user={user} type="mobile" />
                    </div>
                </SheetContent>
            </Sheet>
        </section>
    );
};

export default MobileNav;