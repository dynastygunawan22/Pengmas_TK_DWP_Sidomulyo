import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const recoverSchema = z.object({
  childFullName: z.string().trim().min(2, "Masukkan nama lengkap calon murid."),
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pilih tanggal lahir yang valid."),
  whatsapp: z
    .string()
    .trim()
    .min(9, "Masukkan nomor WhatsApp yang digunakan saat mendaftar.")
    .max(25),
});

function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function normalizeIndonesianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("62")) {
    return `0${digits.slice(2)}`;
  }
  return digits;
}

function toUtcDateKey(date: Date): string {
  return date.toISOString().split("T")[0];
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = recoverSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Lengkapi seluruh data verifikasi." },
        { status: 400 }
      );
    }

    const targetName = normalizeName(parsed.data.childFullName);
    const targetDateKey = parsed.data.birthDate;
    const targetPhone = normalizeIndonesianPhone(parsed.data.whatsapp);

    // Query candidates within +-1 day window to avoid timezone boundary edge cases
    const baseDate = new Date(`${targetDateKey}T00:00:00.000Z`);
    const dayStart = new Date(baseDate.getTime() - 24 * 60 * 60 * 1000);
    const dayEnd = new Date(baseDate.getTime() + 48 * 60 * 60 * 1000);

    const candidates = await prisma.pmbRegistration.findMany({
      where: {
        birthDate: {
          gte: dayStart,
          lt: dayEnd,
        },
      },
      select: {
        registrationNo: true,
        academicYear: true,
        childFullName: true,
        birthDate: true,
        whatsapp: true,
        targetGroup: true,
        status: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const matches = candidates
      .filter(
        (item) =>
          toUtcDateKey(item.birthDate) === targetDateKey &&
          normalizeName(item.childFullName) === targetName &&
          normalizeIndonesianPhone(item.whatsapp) === targetPhone
      )
      .map((item) => ({
        registrationNo: item.registrationNo,
        academicYear: item.academicYear,
        childFullName: item.childFullName,
        targetGroup: item.targetGroup,
        status: item.status,
        createdAt: item.createdAt,
      }));

    if (matches.length === 0) {
      return NextResponse.json(
        {
          error:
            "Data pendaftaran tidak ditemukan. Pastikan Nama Lengkap Anak, Tanggal Lahir, dan Nomor WhatsApp sesuai dengan data saat mendaftar.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ registrations: matches });
  } catch (error) {
    console.error("PMB recover error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat mencari nomor pendaftaran." },
      { status: 500 }
    );
  }
}
