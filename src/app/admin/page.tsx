import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TopUtilityBar } from "@/components/TopUtilityBar";
import { PortalHeader } from "@/components/PortalHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Dashboard Admin Sekolah",
};

export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "ADMIN") redirect("/guru");

  const [registrations, students, users] = await Promise.all([
    prisma.pmbRegistration.findMany({
      include: {
        student: { select: { id: true, nis: true, rombel: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.student.findMany({
      include: { _count: { select: { assessments: true } } },
      orderBy: [{ rombel: "asc" }, { fullName: "asc" }],
    }),
    prisma.user.findMany({
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        jabatan: true,
        rombel: true,
        isActive: true,
        createdAt: true,
        _count: { select: { assessments: true } },
      },
      orderBy: [{ role: "asc" }, { name: "asc" }],
    }),
  ]);

  const serializedRegistrations = registrations.map((r) => ({
    ...r,
    birthDate: r.birthDate.toISOString(),
    createdAt: r.createdAt.toISOString(),
  }));

  const serializedStudents = students.map((s) => ({
    ...s,
    birthDate: s.birthDate.toISOString(),
  }));

  const serializedUsers = users.map((u) => ({
    ...u,
    createdAt: u.createdAt.toISOString(),
  }));

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <TopUtilityBar active="portal" portalHref="/admin" portalLabel="Portal Admin" />
      <PortalHeader session={session} activeArea="admin" />

      <main className="flex-1 pb-14">
        <AdminDashboardClient
          currentUserId={session.userId}
          initialRegistrations={serializedRegistrations}
          initialStudents={serializedStudents}
          initialUsers={serializedUsers}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
