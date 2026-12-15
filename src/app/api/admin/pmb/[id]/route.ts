import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const pmbUpdateSchema = z.object({
  status: z
    .enum([
      "MENUNGGU_VERIFIKASI",
      "BERKAS_BELUM_LENGKAP",
      "BERKAS_LENGKAP",
      "DITERIMA",
      "TIDAK_DITERIMA",
    ])
    .optional(),
  hasAkta: z.boolean().optional(),
  hasKk: z.boolean().optional(),
  hasFoto: z.boolean().optional(),
  adminNotes: z.string().max(500).nullable().optional(),
  targetGroup: z.enum(["TK A", "TK B"]).optional(),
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
    const parsed = pmbUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data pembaruan tidak valid." },
        { status: 400 }
      );
    }

    const updated = await prisma.pmbRegistration.update({
      where: { id },
      data: parsed.data,
      include: {
        student: {
          select: { id: true, nis: true, rombel: true },
        },
      },
    });

    return NextResponse.json({ registration: updated });
  } catch (error) {
    console.error("PMB update error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui data pendaftaran." },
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
    await prisma.pmbRegistration.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PMB delete error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus data pendaftar." },
      { status: 500 }
    );
  }
}
