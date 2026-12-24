"use client";

import { useAuth } from "@/app/hooks/useAuth";
import BusinessDetailsForm from "@/components/shared/business/BusinessDetailsForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SettingsPage() {
  const { user, refreshUser } = useAuth();

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your business profile and the details shown on customer
          invoices.
        </p>
      </div>

      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle>Business Details</CardTitle>
          <CardDescription>
            Changes apply immediately to newly printed, downloaded, and shared
            invoices.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <BusinessDetailsForm
            mode="settings"
            initialBusiness={user?.business}
            defaultOwnerName={user?.name}
            defaultEmail={user?.email}
            onSaved={async () => {
              await refreshUser();
            }}
          />
        </CardContent>
      </Card>

      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Your signed-in user information.</CardDescription>
        </CardHeader>

        <CardContent className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted-foreground">Name</p>
            <p className="font-medium">{user?.name}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Email</p>
            <p className="truncate font-medium">{user?.email}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Role</p>
            <p className="font-medium">{user?.role}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
