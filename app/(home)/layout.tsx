import Header from "@/components/shared/Header";
import React from "react";

const layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="h-dvh p-6">
      <Header />
      {children}
    </div>
  );
};

export default layout;
