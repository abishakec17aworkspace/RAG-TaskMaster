import React, { ReactNode } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

type BaseLayoutProps = {
  children: ReactNode;
};

export default function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <SafeAreaView
      edges={["top", "bottom", "left", "right"]}
      className="flex-1 bg-slate-950"
    >
      {children}
    </SafeAreaView>
  );
}