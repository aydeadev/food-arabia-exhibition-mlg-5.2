"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Users,
  Briefcase,
  Mail,
  Newspaper,
  Download,
  Loader2,
  Lock,
  TrendingUp,
  MapPin,
  Package,
} from "lucide-react";

interface AdminStats {
  stats: {
    visitors: number;
    exhibitors: number;
    messages: number;
    subscribers: number;
    brochures: number;
  };
  breakdowns: {
    exhibitorStatuses: { status: string; count: number }[];
    visitorCountries: { country: string; count: number }[];
    exhibitorSectors: { sector: string; count: number }[];
  };
  recent: {
    visitors: {
      id: string;
      fullName: string;
      email: string;
      country: string;
      company: string | null;
      ticketCode: string;
      createdAt: string;
      checkedIn: boolean;
    }[];
    exhibitors: {
      id: string;
      firstName: string;
      lastName: string;
      email: string;
      company: string;
      country: string;
      targetSector: string;
      standType: string;
      status: string;
      createdAt: string;
    }[];
  };
}

const DEFAULT_TOKEN = "foodarabia-admin";

export function AdminDashboardModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [token, setToken] = React.useState(DEFAULT_TOKEN);
  const [authed, setAuthed] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<AdminStats | null>(null);
  const [error, setError] = React.useState("");

  const fetchData = React.useCallback(async (t: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/stats", {
        headers: { Authorization: `Bearer ${t}` },
      });
      if (res.status === 401) {
        setAuthed(false);
        setError("Invalid token. Access denied.");
        return;
      }
      const json = await res.json();
      if (json.ok) {
        setAuthed(true);
        setData(json);
      } else {
        setError(json.message || "Failed to load data.");
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (open && authed && !data) fetchData(token);
  }, [open, authed, data, fetchData, token]);

  const onLogin = (e: React.FormEvent) => {
    e.preventDefault();
    fetchData(token);
  };

  const handleExport = async (type: "visitors" | "exhibitors" | "subscribers") => {
    try {
      const res = await fetch(`/api/admin/export?type=${type}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `food-arabia-${type}-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("export failed", e);
    }
  };

  const statCards = [
    { key: "visitors", label: "Visitor Registrations", icon: Users, color: "text-brand" },
    { key: "exhibitors", label: "Exhibitor Enquiries", icon: Briefcase, color: "text-brand" },
    { key: "messages", label: "Contact Messages", icon: Mail, color: "text-brand" },
    { key: "subscribers", label: "Newsletter Subscribers", icon: Newspaper, color: "text-brand" },
    { key: "brochures", label: "Brochure Downloads", icon: Download, color: "text-brand" },
  ] as const;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[860px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        <DialogTitle className="font-display text-2xl font-bold text-ink flex items-center gap-2">
          <Lock className="h-5 w-5 text-brand" />
          Admin Dashboard
        </DialogTitle>

        {!authed ? (
          <form onSubmit={onLogin} className="py-6 space-y-4 max-w-sm mx-auto">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand/10">
                <Lock className="h-6 w-6 text-brand" />
              </div>
              <p className="text-sm text-muted-foreground">
                Enter the admin token to view registration and enquiry data.
              </p>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Admin token</Label>
              <Input
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Admin token"
              />
            </div>
            {error && <p className="text-xs text-destructive">{error}</p>}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-brand text-white hover:bg-brand-dark font-semibold"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Access dashboard"}
            </Button>
            <p className="text-[10px] text-muted-foreground text-center">
              Demo token: <code className="bg-muted px-1 rounded">foodarabia-admin</code>
            </p>
          </form>
        ) : data ? (
          <div className="mt-4 space-y-6">
            {/* Stat cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {statCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.key}
                    className="rounded-lg border border-border bg-card p-4"
                  >
                    <Icon className={`h-4 w-4 ${card.color} mb-2`} />
                    <div className="font-display text-2xl font-bold text-ink tabular-nums">
                      {data.stats[card.key]}
                    </div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground leading-tight mt-0.5">
                      {card.label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Breakdowns */}
            <div className="grid md:grid-cols-3 gap-4">
              <BreakdownCard
                title="Visitor countries"
                icon={MapPin}
                items={data.breakdowns.visitorCountries.map((c) => ({
                  label: c.country,
                  count: c.count,
                }))}
              />
              <BreakdownCard
                title="Exhibitor sectors"
                icon={Package}
                items={data.breakdowns.exhibitorSectors.map((s) => ({
                  label: s.sector,
                  count: s.count,
                }))}
              />
              <BreakdownCard
                title="Enquiry statuses"
                icon={TrendingUp}
                items={data.breakdowns.exhibitorStatuses.map((s) => ({
                  label: s.status,
                  count: s.count,
                }))}
              />
            </div>

            {/* Recent visitors */}
            <div>
              <h3 className="text-sm font-semibold text-ink mb-2 flex items-center gap-1.5">
                <Users className="h-4 w-4 text-brand" />
                Recent visitor registrations
              </h3>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full text-xs">
                  <thead className="bg-muted/50 text-muted-foreground">
                    <tr>
                      <th className="text-left font-medium px-3 py-2">Name</th>
                      <th className="text-left font-medium px-3 py-2 hidden sm:table-cell">Email</th>
                      <th className="text-left font-medium px-3 py-2 hidden md:table-cell">Country</th>
                      <th className="text-left font-medium px-3 py-2">Ticket</th>
                      <th className="text-left font-medium px-3 py-2 hidden sm:table-cell">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {data.recent.visitors.length === 0 ? (
                      <tr><td colSpan={5} className="px-3 py-6 text-center text-muted-foreground">No registrations yet.</td></tr>
                    ) : (
                      data.recent.visitors.map((v) => (
                        <tr key={v.id} className="hover:bg-muted/30">
                          <td className="px-3 py-2 font-medium text-ink">{v.fullName}</td>
                          <td className="px-3 py-2 text-muted-foreground hidden sm:table-cell">{v.email}</td>
                          <td className="px-3 py-2 text-muted-foreground hidden md:table-cell">{v.country}</td>
                          <td className="px-3 py-2 font-mono text-brand">{v.ticketCode}</td>
                          <td className="px-3 py-2 text-muted-foreground hidden sm:table-cell">
                            {new Date(v.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent exhibitors */}
            <div>
              <h3 className="text-sm font-semibold text-ink mb-2 flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-brand" />
                Recent exhibitor enquiries
              </h3>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full text-xs">
                  <thead className="bg-muted/50 text-muted-foreground">
                    <tr>
                      <th className="text-left font-medium px-3 py-2">Company</th>
                      <th className="text-left font-medium px-3 py-2 hidden sm:table-cell">Contact</th>
                      <th className="text-left font-medium px-3 py-2 hidden md:table-cell">Sector</th>
                      <th className="text-left font-medium px-3 py-2">Status</th>
                      <th className="text-left font-medium px-3 py-2 hidden sm:table-cell">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {data.recent.exhibitors.length === 0 ? (
                      <tr><td colSpan={5} className="px-3 py-6 text-center text-muted-foreground">No enquiries yet.</td></tr>
                    ) : (
                      data.recent.exhibitors.map((e) => (
                        <tr key={e.id} className="hover:bg-muted/30">
                          <td className="px-3 py-2 font-medium text-ink">{e.company}</td>
                          <td className="px-3 py-2 text-muted-foreground hidden sm:table-cell">{e.firstName} {e.lastName}</td>
                          <td className="px-3 py-2 text-muted-foreground hidden md:table-cell">{e.targetSector}</td>
                          <td className="px-3 py-2">
                            <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase ${
                              e.status === "new" ? "bg-brand/10 text-brand" :
                              e.status === "confirmed" ? "bg-green-100 text-green-700" :
                              "bg-muted text-muted-foreground"
                            }`}>
                              {e.status}
                            </span>
                          </td>
                          <td className="px-3 py-2 text-muted-foreground hidden sm:table-cell">
                            {new Date(e.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Export */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t border-border">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Download className="h-3.5 w-3.5 text-brand" />
                Export data as CSV
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleExport("visitors")}
                  className="border-border text-xs h-8"
                >
                  Visitors
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleExport("exhibitors")}
                  className="border-border text-xs h-8"
                >
                  Exhibitors
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleExport("subscribers")}
                  className="border-border text-xs h-8"
                >
                  Subscribers
                </Button>
                <Button variant="ghost" size="sm" onClick={onClose} className="text-xs h-8 ml-2">
                  Close
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-12 text-center">
            <Loader2 className="h-6 w-6 text-brand animate-spin mx-auto" />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function BreakdownCard({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  items: { label: string; count: number }[];
}) {
  const max = Math.max(...items.map((i) => i.count), 1);
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-1.5 mb-3">
        <Icon className="h-3.5 w-3.5 text-brand" />
        <h4 className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          {title}
        </h4>
      </div>
      {items.length === 0 ? (
        <p className="text-xs text-muted-foreground">No data yet.</p>
      ) : (
        <div className="space-y-1.5">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className="text-xs text-ink truncate flex-1">{item.label}</div>
              <div className="flex-shrink-0 w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand rounded-full"
                  style={{ width: `${(item.count / max) * 100}%` }}
                />
              </div>
              <div className="text-xs font-semibold text-ink tabular-nums w-5 text-right">
                {item.count}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
