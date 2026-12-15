import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { CURRENT_ACADEMIC_YEAR } from "@/lib/constants";

const assessmentSchema = z.object({
  studentId: z.string().min(1, "Murid wajib dipilih."),
  academicYear: z.string().trim().default(CURRENT_ACADEMIC_YEAR),
  semester: z.enum(["Semester 1", "Semester 2"]),
  agamaBudiPekerti: z
    .string()
    .trim()
    .min(10, "Narasi Nilai Agama & Budi Pekerti minimal 10 karakter."),
  jatiDiri: z
    .string()
    .trim()
    .min(10, "Narasi Jati Diri & Sosial-Emosional minimal 10 karakter."),
  literasiSteams: z
    .string()
    .trim()
    .min(10, "Narasi Dasar Literasi, Matematika, Sains & Seni minimal 10 karakter."),
  kokurikulerEkstra: z.string().trim().max(1500).optional().or(z.literal("")),
  catatanGuru: z.string().trim().max(1500).optional().or(z.literal("")),
  tinggiBadanCm: z.number().int().min(50).max(160).nullable().optional(),
  beratBadanKg: z.number().min(5).max(80).nullable().optional(),
  sakitDays: z.number().int().min(0).max(100).default(0),
  izinDays: z.number().int().min(0).max(100).default(0),
  tanpaKeteranganDays: z.number().int().min(0).max(100).default(0),
  reportDate: z.string().trim().max(80).optional().or(z.literal("")),
  status: z.enum(["DRAFT", "FINAL"]).default("DRAFT"),
});

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = assessmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data penilaian belum lengkap." },
        { status: 400 }
      );
    }

    const d = parsed.data;

    const student = await prisma.student.findUnique({ where: { id: d.studentId } });
    if (!student) {
      return NextResponse.json({ error: "Data murid tidak ditemukan." }, { status: 404 });
    }

    const assessment = await prisma.assessment.upsert({
      where: {
        studentId_academicYear_semester: {
          studentId: d.studentId,
          academicYear: d.academicYear,
          semester: d.semester,
        },
      },
      update: {
        teacherId: session.userId,
        agamaBudiPekerti: d.agamaBudiPekerti,
        jatiDiri: d.jatiDiri,
        literasiSteams: d.literasiSteams,
        kokurikulerEkstra: d.kokurikulerEkstra || null,
        catatanGuru: d.catatanGuru || null,
        tinggiBadanCm: d.tinggiBadanCm ?? null,
        beratBadanKg: d.beratBadanKg ?? null,
        sakitDays: d.sakitDays,
        izinDays: d.izinDays,
        tanpaKeteranganDays: d.tanpaKeteranganDays,
        reportDate: d.reportDate || null,
        status: d.status,
      },
      create: {
        studentId: d.studentId,
        teacherId: session.userId,
        academicYear: d.academicYear,
        semester: d.semester,
        agamaBudiPekerti: d.agamaBudiPekerti,
        jatiDiri: d.jatiDiri,
        literasiSteams: d.literasiSteams,
        kokurikulerEkstra: d.kokurikulerEkstra || null,
        catatanGuru: d.catatanGuru || null,
        tinggiBadanCm: d.tinggiBadanCm ?? null,
        beratBadanKg: d.beratBadanKg ?? null,
        sakitDays: d.sakitDays,
        izinDays: d.izinDays,
        tanpaKeteranganDays: d.tanpaKeteranganDays,
        reportDate: d.reportDate || null,
        status: d.status,
      },
      include: {
        teacher: { select: { id: true, name: true, jabatan: true } },
      },
    });

    return NextResponse.json({ assessment });
  } catch (error) {
    console.error("Save assessment error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan penilaian perkembangan anak." },
      { status: 500 }
    );
  }
}
