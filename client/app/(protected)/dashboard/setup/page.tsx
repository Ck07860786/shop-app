"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Store } from "lucide-react";

import { useAuth } from "@/app/hooks/useAuth";
import BusinessDetailsForm from "@/components/shared/business/BusinessDetailsForm";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function BusinessSetupPage() {
  const { user, refreshUser, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user?.business) {
      router.replace("/dashboard");
    }
  }, [user, router]);

  if (!user || user.business) {
    return null;
  }

  const handleSaved = async () => {
    await refreshUser();
    router.replace("/dashboard");
  };

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-teal-600 text-white">
              <Store className="size-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                Complete your business profile
              </h1>
              <p className="text-sm text-muted-foreground">
                Welcome, {user.name}! Tell us about your shop to get started.
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => void logout()}
            className="text-muted-foreground hover:text-foreground"
          >
            <LogOut className="mr-1.5 size-4" />
            Logout
          </Button>
        </div>

        <Card className="border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Business Details</CardTitle>
            <CardDescription>
              These details will appear on your sales invoices and PDFs. Only
              fields marked with <span className="text-rose-500">*</span> are
              required — you can update everything anytime in Settings.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <BusinessDetailsForm
              mode="onboarding"
              initialBusiness={user.business}
              defaultOwnerName={user.name}
              defaultEmail={user.email}
              onSaved={handleSaved}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
