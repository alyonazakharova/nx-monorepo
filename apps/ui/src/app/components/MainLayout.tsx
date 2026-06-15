import TheNavbar from "./TheNavbar";

interface MainLayoutProps {
    children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
    return (
        <div className="d-flex flex-column" style={{ height: "100vh" }}>
            <TheNavbar />

            <div className="flex-grow-1 overflow-hidden d-flex flex-column">
                {children}
            </div>
        </div>
    );
}
