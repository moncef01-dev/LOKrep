"use client";

import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, User } from "firebase/auth";
import { app } from "@/lib/firebase";
import DashboardSidebar from "@/components/DashboardSidebar";

export default function BookingsPageClient() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const auth = getAuth(app);
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-50">
                <DashboardSidebar />
                <main className="flex-1 p-8">
                    <div className="flex items-center justify-center h-64">
                        <p className="text-gray-500">Loading...</p>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            <DashboardSidebar />
            <main className="flex-1 p-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Bookings</h1>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <p className="text-gray-500">Booking management interface will go here.</p>
                    {user && (
                        <p className="text-sm text-gray-400 mt-2">
                            Logged in as: {user.email}
                        </p>
                    )}
                    {/* List of bookings, Confirm/Cancel buttons, etc. */}
                </div>
            </main>
        </div>
    );
}
