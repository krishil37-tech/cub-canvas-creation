import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Plus, Trash2, ArrowUp, ArrowDown, Save } from "lucide-react";
import { toast } from "sonner";

type NavLinkRow = {
  id: string;
  label: string;
  target: string;
  sort_order: number;
  is_visible: boolean;
};

type Settings = {
  apply_label: string;
  apply_target: string;
  apply_visible: boolean;
  glass_blur: number;
  glass_opacity: number;
  border_opacity: number;
  accent_color: string;
};

const DEFAULTS: Settings = {
  apply_label: "Apply Now",
  apply_target: "#admissions",
  apply_visible: true,
  glass_blur: 22,
  glass_opacity: 0.55,
  border_opacity: 0.5,
  accent_color: "28 90% 52%",
};

export default function NavigationAdminSection() {
  const [items, setItems] = useState<NavLinkRow[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ label: "", target: "#" });
  const [settings, setSettings] = useState<Settings>(DEFAULTS);

  const load = async () => {
    const { data } = await (supabase as any)
      .from("nav_links")
      .select("*")
      .order("sort_order");
    if (data) setItems(data);

    const { data: s } = await supabase
      .from("site_content")
      .select("key,value")
      .eq("section", "navbar");
    if (s && s.length) {
      const map: Record<string, string> = {};
      s.forEach((r: any) => { map[r.key] = r.value; });
      setSettings({
        apply_label: map.apply_label ?? DEFAULTS.apply_label,
        apply_target: map.apply_target ?? DEFAULTS.apply_target,
        apply_visible: map.apply_visible ? map.apply_visible === "true" : DEFAULTS.apply_visible,
        glass_blur: map.glass_blur ? Number(map.glass_blur) : DEFAULTS.glass_blur,
        glass_opacity: map.glass_opacity ? Number(map.glass_opacity) : DEFAULTS.glass_opacity,
        border_opacity: map.border_opacity ? Number(map.border_opacity) : DEFAULTS.border_opacity,
        accent_color: map.accent_color ?? DEFAULTS.accent_color,
      });
    }
  };
  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!form.label.trim() || !form.target.trim()) {
      toast.error("Label and target are required");
      return;
    }
    const nextOrder = items.length > 0 ? Math.max(...items.map(i => i.sort_order)) + 1 : 1;
    await (supabase as any).from("nav_links").insert({
      label: form.label.trim(),
      target: form.target.trim(),
      sort_order: nextOrder,
    });
    setForm({ label: "", target: "#" });
    setShowAdd(false);
    load();
    toast.success("Link added!");
  };

  const update = async (id: string, updates: Partial<NavLinkRow>) => {
    await (supabase as any).from("nav_links").update(updates).eq("id", id);
    load();
  };

  const remove = async (id: string) => {
    await (supabase as any).from("nav_links").delete().eq("id", id);
    load();
    toast.success("Deleted");
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const a = items[idx], b = items[target];
    await (supabase as any).from("nav_links").update({ sort_order: b.sort_order }).eq("id", a.id);
    await (supabase as any).from("nav_links").update({ sort_order: a.sort_order }).eq("id", b.id);
    load();
  };

  const saveSettings = async () => {
    const rows = [
      { key: "apply_label", value: settings.apply_label },
      { key: "apply_target", value: settings.apply_target },
      { key: "apply_visible", value: String(settings.apply_visible) },
      { key: "glass_blur", value: String(settings.glass_blur) },
      { key: "glass_opacity", value: String(settings.glass_opacity) },
      { key: "border_opacity", value: String(settings.border_opacity) },
      { key: "accent_color", value: settings.accent_color },
    ];
    for (const r of rows) {
      const { data: existing } = await supabase
        .from("site_content")
        .select("id")
        .eq("section", "navbar")
        .eq("key", r.key)
        .maybeSingle();
      if (existing?.id) {
        await supabase.from("site_content").update({ value: r.value }).eq("id", existing.id);
      } else {
        await supabase.from("site_content").insert({ section: "navbar", ...r });
      }
    }
    toast.success("Navbar settings saved");
  };

  return (
    <div className="space-y-6">
      {/* Apply Now button + glass styling */}
      <Card className="border-primary/20">
        <CardContent className="pt-4 space-y-4">
          <h3 className="font-bold font-body">Apply Now Button</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <Label className="text-xs font-body">Button label</Label>
              <Input
                value={settings.apply_label}
                onChange={e => setSettings(s => ({ ...s, apply_label: e.target.value }))}
              />
            </div>
            <div>
              <Label className="text-xs font-body">Target (anchor or URL)</Label>
              <Input
                value={settings.apply_target}
                onChange={e => setSettings(s => ({ ...s, apply_target: e.target.value }))}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              checked={settings.apply_visible}
              onCheckedChange={(v) => setSettings(s => ({ ...s, apply_visible: v }))}
            />
            <span className="text-xs font-body text-muted-foreground">
              {settings.apply_visible ? "Visible" : "Hidden"}
            </span>
          </div>

          <hr className="my-2 border-border" />

          <h3 className="font-bold font-body">Liquid-Glass Style</h3>
          <div className="space-y-3">
            <div>
              <Label className="text-xs font-body">
                Glass blur: {settings.glass_blur}px
              </Label>
              <Slider
                min={0} max={40} step={1}
                value={[settings.glass_blur]}
                onValueChange={([v]) => setSettings(s => ({ ...s, glass_blur: v }))}
              />
            </div>
            <div>
              <Label className="text-xs font-body">
                Background opacity: {settings.glass_opacity.toFixed(2)}
              </Label>
              <Slider
                min={0.1} max={1} step={0.05}
                value={[settings.glass_opacity]}
                onValueChange={([v]) => setSettings(s => ({ ...s, glass_opacity: v }))}
              />
            </div>
            <div>
              <Label className="text-xs font-body">
                Border opacity: {settings.border_opacity.toFixed(2)}
              </Label>
              <Slider
                min={0} max={1} step={0.05}
                value={[settings.border_opacity]}
                onValueChange={([v]) => setSettings(s => ({ ...s, border_opacity: v }))}
              />
            </div>
            <div>
              <Label className="text-xs font-body">
                Accent color (HSL: "H S% L%")
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  value={settings.accent_color}
                  onChange={e => setSettings(s => ({ ...s, accent_color: e.target.value }))}
                  placeholder="28 90% 52%"
                />
                <div
                  className="h-9 w-12 rounded-md border border-border"
                  style={{ backgroundColor: `hsl(${settings.accent_color})` }}
                  aria-label="Accent preview"
                />
              </div>
            </div>
          </div>

          <Button onClick={saveSettings}>
            <Save className="h-4 w-4 mr-1" /> Save settings
          </Button>
        </CardContent>
      </Card>

      {/* Links list */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground font-body">
          {items.length} navigation link{items.length === 1 ? "" : "s"}
        </p>
        <Button size="sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="h-4 w-4 mr-1" /> Add Link
        </Button>
      </div>

      {showAdd && (
        <Card className="border-primary/30">
          <CardContent className="pt-4 space-y-3">
            <div>
              <Label className="text-xs font-body">Label</Label>
              <Input
                value={form.label}
                onChange={e => setForm(f => ({ ...f, label: e.target.value }))}
                placeholder="e.g. About"
              />
            </div>
            <div>
              <Label className="text-xs font-body">Target (section anchor or URL)</Label>
              <Input
                value={form.target}
                onChange={e => setForm(f => ({ ...f, target: e.target.value }))}
                placeholder="#about"
              />
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={add}>Add</Button>
              <Button size="sm" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {items.map((item, idx) => (
        <Card key={item.id}>
          <CardContent className="pt-4 space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex flex-col gap-1 pt-1">
                <Button
                  size="icon" variant="ghost" className="h-7 w-7"
                  onClick={() => move(idx, -1)} disabled={idx === 0}
                  aria-label="Move up"
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
                <Button
                  size="icon" variant="ghost" className="h-7 w-7"
                  onClick={() => move(idx, 1)} disabled={idx === items.length - 1}
                  aria-label="Move down"
                >
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex-1 space-y-2">
                <div className="grid sm:grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs font-body">Label</Label>
                    <Input
                      defaultValue={item.label}
                      onBlur={e => { if (e.target.value !== item.label) update(item.id, { label: e.target.value }); }}
                      placeholder="Label"
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-body">Target</Label>
                    <Input
                      defaultValue={item.target}
                      onBlur={e => { if (e.target.value !== item.target) update(item.id, { target: e.target.value }); }}
                      placeholder="#section or https://..."
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <Switch
                    checked={item.is_visible}
                    onCheckedChange={(v) => update(item.id, { is_visible: v })}
                  />
                  <span className="text-xs font-body text-muted-foreground">
                    {item.is_visible ? "Visible" : "Hidden"}
                  </span>
                </div>
              </div>
              <Button
                size="icon" variant="ghost"
                className="text-destructive h-8 w-8"
                onClick={() => remove(item.id)}
                aria-label="Delete link"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {items.length === 0 && !showAdd && (
        <p className="text-muted-foreground text-center py-6 font-body text-sm">
          No navigation links yet. Add your first link.
        </p>
      )}
    </div>
  );
}
