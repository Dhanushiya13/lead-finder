import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Building2, MapPin, UserSearch, Download, Loader2 } from "lucide-react";

const Index = () => {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!company && !role && !location) return;
    setLoading(true);
    setSuccess(false);

    try {
      const response = await fetch(
        "https://dhanushiya04.app.n8n.cloud/webhook/linkedin-lead",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ company, role, location }),
        }
      );

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "leads.csv";
      a.click();
      window.URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-card border-border/60">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <UserSearch className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
            LinkedIn Lead Engine
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Enter search parameters to generate leads
          </p>
        </CardHeader>
        <CardContent className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label htmlFor="company" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Company Name
            </Label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
              <Input
                id="company"
                placeholder="e.g. Google"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="role" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Role
            </Label>
            <div className="relative">
              <UserSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
              <Input
                id="role"
                placeholder="e.g. Software Engineer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="location" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Location
            </Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
              <Input
                id="location"
                placeholder="e.g. San Francisco"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading || (!company && !role && !location)}
            className="w-full mt-2 h-11 text-sm font-semibold"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Finding high-quality profiles…
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Get LinkedIn Leads
              </>
            )}
          </Button>

          {success && (
            <div className="text-center py-3 rounded-lg bg-accent/50 border border-accent">
              <p className="text-sm font-medium text-foreground">
                ✅ Profiles ready — CSV downloaded!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
