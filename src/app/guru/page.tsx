import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { CURRENT_ACADEMIC_YEAR } from "@/lib/constants";
import { TopUtilityBar } from "@/components/TopUtilityBar";
import { PortalHeader } from "@/components/PortalHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GuruPortalClient } from "@/components/guru/GuruPortalClient";

export const metadata: Metadata = {
  title: "Portal Guru — Penilaian & Rapor PAUD",
};

export default async function GuruPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const students = await prisma.student.findMany({
    where: { status: "AKTIF" },
    include: {
      assessments: {
        where: {
          academicYear: CURRENT_ACADEMIC_YEAR,
          semester: "Semester 1",
        },
        include: {
          teacher: { select: { id: true, name: true, jabatan: true } },
        },
        take: 1,
      },
    },
    orderBy: [{ rombel: "asc" }, { fullName: "asc" }],
  });

  const serializedStudents = students.map((s) => ({
    ...s,
    birthDate: s.birthDate.toISOString(),
  }));

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <TopUtilityBar
        active="portal"
        portalHref={session.role === "ADMIN" ? "/admin" : "/guru"}
        portalLabel={session.role === "ADMIN" ? "Portal Admin" : "Portal Guru"}
      />
      <PortalHeader session={session} activeArea="guru" />

      <main className="flex-1 pb-14">
        <GuruPortalClient
          teacherName={session.name}
          defaultRombel={session.rombel}
          initialStudents={serializedStudents}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
