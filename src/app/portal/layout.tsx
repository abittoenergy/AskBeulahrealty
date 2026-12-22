import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Consultant Portal", template: "%s | AskBeulah Consultants" },
  robots: { index: false, follow: false },
};

export default function PortalLayout({ children }: LayoutProps<"/portal">) {
  return children;
}
