import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
  }

  const status = request.nextUrl.searchParams.get("status")?.trim();
  const q = request.nextUrl.searchParams.get("q")?.trim();

  const registrations = await prisma.pmbRegistration.findMany({
    where: {
      ...(status && status !== "ALL" ? { status } : {}),
      ...(q
        ? {
            OR: [
              { registrationNo: { contains: q } },
              { childFullName: { contains: q } },
              { parentName: { contains: q } },
              { whatsapp: { contains: q } },
            ],
          }
        : {}),
    },
    include: {
      student: {
        select: { id: true, nis: true, rombel: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ registrations });
}
