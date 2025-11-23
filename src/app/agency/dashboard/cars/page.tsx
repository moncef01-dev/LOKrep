import DashboardSidebar from "@/components/DashboardSidebar";

export default function AgencyCars() {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <DashboardSidebar />
            <main className="flex-1 p-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">My Cars</h1>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <p className="text-gray-500">Car management interface will go here.</p>
                    {/* List of cars, Add Car button, etc. */}
                </div>
            </main>
        </div>
    );
}
