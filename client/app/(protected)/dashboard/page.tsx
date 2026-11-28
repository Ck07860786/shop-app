"use client";
import { useAuth } from "@/app/hooks/useAuth";



export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Welcome, {user?.name}!
      </h1>


      <p className="mt-2 text-gray-500">
        Welcome to your ShopFlow dashboard.
      </p>
    </main>
  );
}