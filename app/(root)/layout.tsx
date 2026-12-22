// this layout will be used for the entire app which is the main component, so it is the root layout
import Sidebar from "../../components/Sidebar";
import React from "react"
import Image from "next/image";
import MobileNav from "@/components/MobileNav";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const loggedIn = { firstName: 'Teddy', lastName: 'JSM' };

    return (
        // main because it is the main page of the app
        // These classes control the sizing and positioning of the dashboard sections.
        // flex h-screen w-full. To adjust the height and the width of the sidebar, positioning it on the left side of the content
        <main className="flex h-screen w-full font-inter">
            {/* all components includes a sidebar */}
            <Sidebar user={loggedIn} />
            <div className="flex flex-1 flex-col">
                <div className="root-layout">
                    <Image src="/icons/logo.svg" width={30} height={30} alt="menu icons" />
                    <div>
                        <MobileNav user={loggedIn} />
                    </div>
                </div>
                {children}
            </div>
            
        </main>
    );
}
