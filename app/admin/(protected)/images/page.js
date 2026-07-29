import { getSettings } from "@/lib/db";
import SiteImagesForm from "@/components/SiteImagesForm";

export const dynamic = "force-dynamic";

export default async function AdminImagesPage() {
  const settings = await getSettings();

  return (
    <div>
      <div className="admin-header">
        <h1>Site Images</h1>
      </div>
      <p style={{ color: "var(--ink-soft)", marginBottom: 28, maxWidth: 560 }}>
        Upload the homepage hero banner and the photo shown for each category section.
      </p>
      <SiteImagesForm settings={settings} />
    </div>
  );
}
