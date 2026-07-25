import { getSettings } from "@/lib/db";
import SettingsForm from "@/components/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div>
      <div className="admin-header">
        <h1>الإعدادات</h1>
      </div>
      <SettingsForm settings={settings} />
    </div>
  );
}
