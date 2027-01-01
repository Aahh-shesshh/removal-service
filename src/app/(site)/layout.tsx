import React from "react";

import Footer from "@/components/layout/footer";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      {/* <Snowfall /> */}
      {children}
      <Footer />
    </div>
  );
}
