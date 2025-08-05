"use client";

import { HeroUIProvider, ToastProvider } from "@heroui/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider>
      <ToastProvider
        placement="top-center"
        toastProps={{
          radius: "md",
          color: "primary",
          variant: "flat",
          timeout: 1000,
        }}
      />
      {children}
    </HeroUIProvider>
  );
}
