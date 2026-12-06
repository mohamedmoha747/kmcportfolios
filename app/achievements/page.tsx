import type { Metadata } from "next";
import PlaceholderPage from "../components/placeholder-page";

export const metadata: Metadata = {
  title: "Our Achievements | Khadir Mohideen College",
};

export default function AchievementsPage() {
  return (
    <PlaceholderPage
      eyebrow="Celebrating KMC"
      title="Our Achievements"
      message="Achievement details will be added here when you share them."
    />
  );
}
