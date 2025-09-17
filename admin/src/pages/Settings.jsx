import { useState } from "react";
import { useAdmin } from "../context/AdminContext";
import { Card, CardContent } from "../components/Card";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/Tabs";
import { Switch } from "../components/Switch";
import { Badge } from "../components/Badge";

export default function Settings() {
  const { settings, updateSettings } = useAdmin();

  const [newCategory, setNewCategory] = useState("");
  const [newPriority, setNewPriority] = useState("");

  const addCategory = () => {
    if (newCategory.trim()) {
      updateSettings({ categories: [...settings.categories, newCategory] });
      setNewCategory("");
    }
  };

  const addPriority = () => {
    if (newPriority.trim()) {
      updateSettings({ priorities: [...settings.priorities, newPriority] });
      setNewPriority("");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">System Settings</h1>
      <p className="text-gray-600 mb-6">
        Configure system-wide settings and preferences
      </p>

      <Tabs defaultValue="general">
        <TabsList className="grid grid-cols-4 w-full mb-6">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="issues">Issue Settings</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="priorities">Priorities</TabsTrigger>
        </TabsList>

        {/* General Tab */}
        <TabsContent value="general">
          <Card>
            <CardContent className="p-6 space-y-6">
              <h2 className="text-lg font-semibold mb-3">General Configuration</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm">Site Name *</label>
                  <Input
                    value={settings.siteName}
                    onChange={(e) => updateSettings({ siteName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm">Admin Email *</label>
                  <Input
                    type="email"
                    value={settings.adminEmail}
                    onChange={(e) => updateSettings({ adminEmail: e.target.value })}
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-sm">Site Description</label>
                  <Input
                    value={settings.siteDesc}
                    onChange={(e) => updateSettings({ siteDesc: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm">Default Language</label>
                  <Input value={settings.language} disabled />
                </div>
                <div>
                  <label className="text-sm">Timezone</label>
                  <Input value={settings.timezone} disabled />
                </div>
                <div>
                  <label className="text-sm">Theme</label>
                  <Input value={settings.theme} disabled />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Issue Settings Tab */}
        <TabsContent value="issues">
          <Card>
            <CardContent className="p-6 space-y-6">
              <h2 className="text-lg font-semibold mb-3">Issue Settings</h2>
              <div>
                <label className="text-sm">Max Issues Per User</label>
                <Input
                  type="number"
                  value={settings.maxIssues}
                  onChange={(e) =>
                    updateSettings({ maxIssues: Number(e.target.value) })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p>Auto-assign Issues</p>
                  <p className="text-xs text-gray-500">
                    Automatically assign issues to departments
                  </p>
                </div>
                <Switch
                  checked={settings.autoAssign}
                  onCheckedChange={(val) => updateSettings({ autoAssign: val })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p>Allow Anonymous Reports</p>
                  <p className="text-xs text-gray-500">
                    Allow users to report issues without registration
                  </p>
                </div>
                <Switch
                  checked={settings.allowAnon}
                  onCheckedChange={(val) => updateSettings({ allowAnon: val })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p>Require Phone Verification</p>
                  <p className="text-xs text-gray-500">
                    Require phone verification for new accounts
                  </p>
                </div>
                <Switch
                  checked={settings.requirePhone}
                  onCheckedChange={(val) => updateSettings({ requirePhone: val })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-lg font-semibold mb-3">Issue Categories</h2>
              <div className="flex gap-2 flex-wrap mb-3">
                {settings.categories.map((c, i) => (
                  <Badge key={i} variant="secondary">
                    {c}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Add new category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                />
                <Button onClick={addCategory}>Add</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Priorities Tab */}
        <TabsContent value="priorities">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-lg font-semibold mb-3">Priority Levels</h2>
              <div className="flex gap-2 flex-wrap mb-3">
                {settings.priorities.map((p, i) => (
                  <Badge key={i} variant="secondary">
                    {p}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Add new priority level"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value)}
                />
                <Button onClick={addPriority}>Add</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
