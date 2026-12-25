
import type { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="flex min-h-dvh">
        {/* Application sidebar will be added here */}

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Dashboard header will be added here */}

          <main
            id="main-content"
            className="flex-1 p-4 sm:p-6"
          >
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
