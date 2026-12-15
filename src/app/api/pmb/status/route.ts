import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const rawNo = request.nextUrl.searchParams.get("no")?.trim().toUpperCase();

  if (!rawNo) {
    return NextResponse.json(
      { error: "Masukkan nomor pendaftaran (contoh: PMB-2026-001)." },
      { status: 400 }
    );
  }

  try {
    const registration = await prisma.pmbRegistration.findUnique({
      where: { registrationNo: rawNo },
      select: {
        registrationNo: true,
        academicYear: true,
        childFullName: true,
        targetGroup: true,
        status: true,
        hasAkta: true,
        hasKk: true,
        hasFoto: true,
        adminNotes: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!registration) {
      return NextResponse.json(
        { error: `Nomor pendaftaran "${rawNo}" tidak ditemukan pada sistem.` },
        { status: 404 }
      );
    }

    return NextResponse.json({ registration });
  } catch (error) {
    console.error("PMB status error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data status pendaftaran." },
      { status: 500 }
    );
  }
}
