// this layout will be used for the entire app which is the main component, so it is the root layout
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        // main because it is the main page of the app
        <main>
            {/* all components includes a sidebar */}
            SIDEBAR
            {children}
        </main>
    );
}
