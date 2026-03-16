import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Building2,
  GraduationCap,
  Users,
  ClipboardCheck,
  ArrowRight,
  BarChart3,
  Shield,
  Layers,
} from "lucide-react";

const FEATURES = [
  {
    icon: BookOpen,
    title: "Subjects & Departments",
    desc: "Organize courses by department with full CRUD and relationship tracking.",
  },
  {
    icon: Building2,
    title: "Department Hierarchy",
    desc: "Link subjects to departments, view nested resources at every level.",
  },
  {
    icon: GraduationCap,
    title: "Classes & Invite Codes",
    desc: "Create classes, assign teachers, and share invite codes for easy joining.",
  },
  {
    icon: Users,
    title: "Multi-Role Access",
    desc: "Admin, teacher, and student roles with scoped dashboards for each.",
  },
  {
    icon: ClipboardCheck,
    title: "Smart Enrollments",
    desc: "Admins assign students directly or students self-enroll via invite code.",
  },
  {
    icon: BarChart3,
    title: "Dashboard & Analytics",
    desc: "KPIs, charts, and latest activity — all at a glance.",
  },
];

const FRONTEND_STACK = [
  { label: "React 19", desc: "UI library" },
  { label: "Refine", desc: "Data-heavy admin framework" },
  { label: "TypeScript", desc: "End-to-end type safety" },
  { label: "Vite", desc: "Fast build tool" },
  { label: "shadcn/ui", desc: "Radix + Tailwind components" },
  { label: "Tailwind CSS", desc: "Utility-first styling" },
  { label: "Recharts", desc: "Dashboard charts" },
  { label: "TanStack Table", desc: "Server-side tables" },
  { label: "Zod", desc: "Form & schema validation" },
  { label: "Cloudinary", desc: "Image upload & CDN" },
];

const BACKEND_STACK = [
  { label: "Spring Boot 3", desc: "Java backend framework" },
  { label: "Spring Security", desc: "Session-based authentication" },
  { label: "PostgreSQL", desc: "Relational database (Neon)" },
  { label: "JPA / Hibernate", desc: "ORM & entity mapping" },
  { label: "Flyway", desc: "Database migrations" },
  { label: "Maven", desc: "Build & dependency management" },
];

export function Landing() {
  return (
    <div className="min-h-svh bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <GraduationCap className="size-8 text-primary" />
            <span className="text-xl">ClassWise</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link to="/register">
              <Button>Get started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24 md:pt-40 md:pb-32">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,var(--primary)/15%,transparent)]" />
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <div className="mx-auto mb-6 flex items-center justify-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-sm text-muted-foreground w-fit">
              <Shield className="size-4" />
              React + Spring Boot full-stack app
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground">
              Manage your classroom.{" "}
              <span className="text-primary">Smarter.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              ClassWise brings subjects, departments, faculty, and enrollments
              into one dashboard. Built for universities and schools, powered by
              Spring Boot and React.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/register">
                <Button size="lg" className="gap-2">
                  Create account
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Sign in
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Everything you need
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Multi-role access, invite codes, cloud image uploads, and a
              real-time analytics dashboard.
            </p>
            <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <Icon className="size-10 text-primary" />
                  <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Tech Stack
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Full-stack application with a React frontend and Spring Boot
              backend, deployed on Vercel and Render.
            </p>

            <div className="mx-auto mt-12 max-w-5xl grid gap-12 lg:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Layers className="size-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Frontend</h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {FRONTEND_STACK.map(({ label, desc }) => (
                    <div
                      key={label}
                      className="rounded-lg border border-border bg-card px-4 py-3"
                    >
                      <span className="font-medium text-foreground">{label}</span>
                      <p className="mt-0.5 text-sm text-muted-foreground">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Shield className="size-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Backend</h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {BACKEND_STACK.map(({ label, desc }) => (
                    <div
                      key={label}
                      className="rounded-lg border border-border bg-card px-4 py-3"
                    >
                      <span className="font-medium text-foreground">{label}</span>
                      <p className="mt-0.5 text-sm text-muted-foreground">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border bg-muted/40 py-16 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Ready to get started?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Sign up as a student or teacher and explore the dashboard.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/register">
                <Button size="lg" className="gap-2">
                  Create account
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Sign in
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <footer className="border-t border-border py-8">
          <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
            <Link to="/" className="flex items-center gap-2 font-semibold">
              <GraduationCap className="size-6 text-primary" />
              ClassWise
            </Link>
            <nav className="flex gap-6 text-sm text-muted-foreground">
              <Link to="/login" className="hover:text-foreground">Sign in</Link>
              <Link to="/register" className="hover:text-foreground">
                Register
              </Link>
            </nav>
          </div>
        </footer>
      </main>
    </div>
  );
}
