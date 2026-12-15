import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const studentUpdateSchema = z.object({
  nis: z.string().trim().max(30).nullable().optional(),
  fullName: z.string().trim().min(2).optional(),
  nickname: z.string().trim().max(50).nullable().optional(),
  gender: z.enum(["L", "P"]).optional(),
  birthPlace: z.string().trim().max(80).nullable().optional(),
  birthDate: z
    .string()
    .refine((v) => !Number.isNaN(Date.parse(v)), "Tanggal lahir tidak valid.")
    .optional(),
  rombel: z.enum(["Kelompok A-1", "Kelompok A-2", "Kelompok B"]).optional(),
  parentName: z.string().trim().min(2).optional(),
  whatsapp: z.string().trim().min(8).optional(),
  address: z.string().trim().min(4).optional(),
  status: z.enum(["AKTIF", "LULUS", "PINDAH"]).optional(),
});

export async function PATCH(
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
    const parsed = studentUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data murid tidak valid." },
        { status: 400 }
      );
    }

    const { birthDate, nis, ...rest } = parsed.data;
    const updated = await prisma.student.update({
      where: { id },
      data: {
        ...rest,
        ...(nis !== undefined ? { nis: nis || null } : {}),
        ...(birthDate ? { birthDate: new Date(birthDate) } : {}),
      },
      include: { _count: { select: { assessments: true } } },
    });

    return NextResponse.json({ student: updated });
  } catch (error) {
    console.error("Update student error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui data murid." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
  }

  const { id } = await context.params;
  try {
    await prisma.student.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete student error:", error);
    return NextResponse.json({ error: "Gagal menghapus data murid." }, { status: 500 });
  }
}
