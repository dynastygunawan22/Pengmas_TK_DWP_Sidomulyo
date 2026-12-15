import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { CURRENT_ACADEMIC_YEAR } from "@/lib/constants";

const studentCreateSchema = z.object({
  nis: z.string().trim().max(30).optional().or(z.literal("")),
  fullName: z.string().trim().min(2, "Nama lengkap murid wajib diisi."),
  nickname: z.string().trim().max(50).optional().or(z.literal("")),
  gender: z.enum(["L", "P"]),
  birthPlace: z.string().trim().max(80).optional().or(z.literal("")),
  birthDate: z.string().refine((v) => !Number.isNaN(Date.parse(v)), "Tanggal lahir tidak valid."),
  rombel: z.enum(["Kelompok A-1", "Kelompok A-2", "Kelompok B"]),
  parentName: z.string().trim().min(2, "Nama orang tua/wali wajib diisi."),
  whatsapp: z.string().trim().min(8, "Nomor WhatsApp wajib diisi."),
  address: z.string().trim().min(4, "Alamat wajib diisi."),
  status: z.enum(["AKTIF", "LULUS", "PINDAH"]).default("AKTIF"),
});

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
  }

  const rombel = request.nextUrl.searchParams.get("rombel")?.trim();
  const q = request.nextUrl.searchParams.get("q")?.trim();

  const students = await prisma.student.findMany({
    where: {
      ...(rombel && rombel !== "ALL" ? { rombel } : {}),
      ...(q
        ? {
            OR: [
              { fullName: { contains: q } },
              { nis: { contains: q } },
              { parentName: { contains: q } },
            ],
          }
        : {}),
    },
    include: {
      _count: { select: { assessments: true } },
    },
    orderBy: [{ rombel: "asc" }, { fullName: "asc" }],
  });

  return NextResponse.json({ students });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = studentCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data murid tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const student = await prisma.student.create({
      data: {
        nis: d.nis || null,
        fullName: d.fullName,
        nickname: d.nickname || null,
        gender: d.gender,
        birthPlace: d.birthPlace || null,
        birthDate: new Date(d.birthDate),
        rombel: d.rombel,
        academicYear: CURRENT_ACADEMIC_YEAR,
        parentName: d.parentName,
        whatsapp: d.whatsapp,
        address: d.address,
        status: d.status,
      },
      include: { _count: { select: { assessments: true } } },
    });

    return NextResponse.json({ student }, { status: 201 });
  } catch (error) {
    console.error("Create student error:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan murid. Pastikan NIS belum digunakan." },
      { status: 500 }
    );
  }
}
