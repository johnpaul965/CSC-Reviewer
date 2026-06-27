import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Library,
  LineChart,
  BookOpen,
  CalendarDays,
  PenTool,
  BrainCircuit,
} from "lucide-react";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { label: "Dashboard", href: "/", icon: LayoutDashboard },
    { label: "Weakness Profile", href: "/weakness", icon: BrainCircuit },
    { label: "Question Bank", href: "/questions", icon: Library },
    { label: "Frequency Analysis", href: "/frequency", icon: LineChart },
    { label: "High-Yield Reviewer", href: "/reviewer/general", icon: BookOpen },
    { label: "Study Plans", href: "/study-plans", icon: CalendarDays },
    { label: "Practice Exam", href: "/practice-exam", icon: PenTool },
  ];

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="w-64 border-r border-border bg-sidebar flex-shrink-0 flex flex-col">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-primary-foreground">
            PH
          </div>
          <div className="font-bold text-sm tracking-tight leading-tight">
            CSE INTEL<br/>
            <span className="text-muted-foreground font-medium text-xs">Command Center</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? location === "/"
                : location.startsWith(item.href.split("/")[1] ? `/${item.href.split("/")[1]}` : item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8">{children}</div>
      </main>
    </div>
  );
}
