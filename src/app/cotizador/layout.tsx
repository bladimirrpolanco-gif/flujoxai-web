import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/cotizador" },
};

export default function CotizadorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
