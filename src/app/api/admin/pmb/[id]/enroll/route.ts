import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const enrollSchema = z.object({
  rombel: z.enum(["Kelompok A-1", "Kelompok A-2", "Kelompok B"]),
  nis: z.string().trim().max(30).optional().or(z.literal("")),
});

async function generateNis(rombel: string): Promise<string> {
  const code = rombel === "Kelompok A-1" ? "A1" : rombel === "Kelompok A-2" ? "A2" : "B";
  const prefix = `2026-${code}-`;
  const latest = await prisma.student.findFirst({
    where: { nis: { startsWith: prefix } },
    orderBy: { nis: "desc" },
    select: { nis: true },
  });
  let seq = 1;
  if (latest?.nis) {
    const parsed = Number.parseInt(latest.nis.replace(prefix, ""), 10);
    if (!Number.isNaN(parsed)) seq = parsed + 1;
  }
  return `${prefix}${String(seq).padStart(3, "0")}`;
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
  }

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = enrollSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Pilih rombongan belajar yang valid." },
        { status: 400 }
      );
    }

    const reg = await prisma.pmbRegistration.findUnique({
      where: { id },
      include: { student: true },
    });

    if (!reg) {
      return NextResponse.json({ error: "Data pendaftar tidak ditemukan." }, { status: 404 });
    }
    if (reg.student) {
      return NextResponse.json(
        { error: "Calon murid ini sudah tercatat sebagai murid aktif." },
        { status: 409 }
      );
    }

    const nis = parsed.data.nis || (await generateNis(parsed.data.rombel));

    const [student] = await prisma.$transaction([
      prisma.student.create({
        data: {
          nis,
          fullName: reg.childFullName,
          nickname: reg.childNickname,
          gender: reg.gender,
          birthPlace: reg.birthPlace,
          birthDate: reg.birthDate,
          rombel: parsed.data.rombel,
          academicYear: reg.academicYear,
          parentName: reg.parentName,
          whatsapp: reg.whatsapp,
          address: reg.address,
          status: "AKTIF",
          pmbRegistrationId: reg.id,
        },
      }),
      prisma.pmbRegistration.update({
        where: { id: reg.id },
        data: { status: "DITERIMA" },
      }),
    ]);

    return NextResponse.json({ student }, { status: 201 });
  } catch (error) {
    console.error("Enroll error:", error);
    return NextResponse.json(
      { error: "Gagal mendaftarkan calon murid menjadi murid aktif. Pastikan NIS belum digunakan." },
      { status: 500 }
    );
  }
}
