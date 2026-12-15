import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const updateTeacherSchema = z.object({
  name: z.string().trim().min(2).optional(),
  role: z.enum(["ADMIN", "GURU"]).optional(),
  jabatan: z.string().trim().max(100).nullable().optional(),
  rombel: z
    .enum(["Kelompok A-1", "Kelompok A-2", "Kelompok B"])
    .nullable()
    .optional()
    .or(z.literal("")),
  isActive: z.boolean().optional(),
  newPassword: z.string().min(6, "Kata sandi baru minimal 6 karakter.").optional().or(z.literal("")),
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
    const parsed = updateTeacherSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data pembaruan akun tidak valid." },
        { status: 400 }
      );
    }

    if (id === session.userId && parsed.data.isActive === false) {
      return NextResponse.json(
        { error: "Anda tidak dapat menonaktifkan akun Admin yang sedang digunakan." },
        { status: 400 }
      );
    }

    const { newPassword, rombel, ...rest } = parsed.data;
    const passwordHash = newPassword ? await bcrypt.hash(newPassword, 10) : undefined;

    const updated = await prisma.user.update({
      where: { id },
      data: {
        ...rest,
        ...(rombel !== undefined ? { rombel: rombel || null } : {}),
        ...(passwordHash ? { passwordHash } : {}),
      },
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
    });

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("Update user error:", error);
    return NextResponse.json({ error: "Gagal memperbarui akun pengguna." }, { status: 500 });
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
  if (id === session.userId) {
    return NextResponse.json(
      { error: "Tidak dapat menghapus akun yang sedang aktif masuk." },
      { status: 400 }
    );
  }

  const assessmentCount = await prisma.assessment.count({ where: { teacherId: id } });
  if (assessmentCount > 0) {
    return NextResponse.json(
      {
        error:
          "Akun guru ini sudah memiliki riwayat penilaian rapor. Nonaktifkan akun saja agar riwayat rapor tetap terjaga.",
      },
      { status: 409 }
    );
  }

  try {
    await prisma.user.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete user error:", error);
    return NextResponse.json({ error: "Gagal menghapus akun pengguna." }, { status: 500 });
  }
}
