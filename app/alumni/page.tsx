import type { Metadata } from "next";
import PlaceholderPage from "../components/placeholder-page";

export const metadata: Metadata = {
  title: "Alumni | Khadir Mohideen College",
};

export default function AlumniPage() {
  return (
    <PlaceholderPage
      eyebrow="Our community"
      title="KMC Alumni"
      message="Alumni details and stories will be added here when you share them."
    />
  );
}
