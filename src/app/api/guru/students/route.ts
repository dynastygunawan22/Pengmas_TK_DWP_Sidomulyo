import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { CURRENT_ACADEMIC_YEAR } from "@/lib/constants";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  const rombel = request.nextUrl.searchParams.get("rombel")?.trim();
  const semester = request.nextUrl.searchParams.get("semester")?.trim() || "Semester 1";
  const academicYear =
    request.nextUrl.searchParams.get("academicYear")?.trim() || CURRENT_ACADEMIC_YEAR;

  const students = await prisma.student.findMany({
    where: {
      status: "AKTIF",
      ...(rombel && rombel !== "ALL" ? { rombel } : {}),
    },
    include: {
      assessments: {
        where: { academicYear, semester },
        include: {
          teacher: { select: { id: true, name: true, jabatan: true } },
        },
        take: 1,
      },
    },
    orderBy: [{ rombel: "asc" }, { fullName: "asc" }],
  });

  return NextResponse.json({ students });
}
