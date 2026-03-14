import { Loader2 } from "lucide-react";

export default function DashboardLoading() {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <Loader2 className="w-8 h-8 text-gold animate-spin" />
      <p className="text-white/30 text-sm">Loading...</p>
    </div>
  );
}
