'use client';

import { Header } from "@/components/header";
import { SideNav } from "@/components/side-nav";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useUser, FirebaseClientProvider } from "@/firebase";
import { redirect } from "next/navigation";
import { useEffect } from "react";

function AppLayoutContent({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && !user) {
      redirect('/login');
    }
  }, [user, isUserLoading]);

  if (isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <SidebarProvider>
      <SideNav />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <FirebaseClientProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </FirebaseClientProvider>
  )
}
