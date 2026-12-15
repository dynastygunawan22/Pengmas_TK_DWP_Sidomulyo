import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { CURRENT_ACADEMIC_YEAR } from "@/lib/constants";

const pmbCreateSchema = z.object({
  childFullName: z.string().trim().min(2, "Nama lengkap calon murid minimal 2 karakter."),
  childNickname: z.string().trim().max(50).optional().or(z.literal("")),
  gender: z.enum(["L", "P"], { message: "Pilih jenis kelamin calon murid." }),
  birthPlace: z.string().trim().min(2, "Tempat lahir wajib diisi."),
  birthDate: z.string().refine((val) => !Number.isNaN(Date.parse(val)), {
    message: "Tanggal lahir tidak valid.",
  }),
  targetGroup: z.enum(["TK A", "TK B"], { message: "Pilih kelompok belajar (TK A / TK B)." }),
  parentName: z.string().trim().min(2, "Nama orang tua/wali wajib diisi."),
  parentRelation: z.enum(["Ayah", "Ibu", "Wali"]).default("Ibu"),
  whatsapp: z
    .string()
    .trim()
    .min(9, "Nomor WhatsApp minimal 9 digit.")
    .max(20, "Nomor WhatsApp terlalu panjang.")
    .regex(/^[0-9+\-\s]+$/, "Format nomor WhatsApp hanya boleh berisi angka."),
  address: z.string().trim().min(5, "Alamat domisili wajib diisi lengkap."),
});

async function generateRegistrationNo(): Promise<string> {
  const yearPrefix = "PMB-2026-";
  const latest = await prisma.pmbRegistration.findFirst({
    where: { registrationNo: { startsWith: yearPrefix } },
    orderBy: { registrationNo: "desc" },
    select: { registrationNo: true },
  });

  let nextNumber = 1;
  if (latest) {
    const parsedNum = Number.parseInt(latest.registrationNo.replace(yearPrefix, ""), 10);
    if (!Number.isNaN(parsedNum)) {
      nextNumber = parsedNum + 1;
    }
  }

  return `${yearPrefix}${String(nextNumber).padStart(3, "0")}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = pmbCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data formulir belum lengkap." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const birthDateObj = new Date(data.birthDate);
    if (birthDateObj > new Date()) {
      return NextResponse.json(
        { error: "Tanggal lahir tidak boleh melebihi hari ini." },
        { status: 400 }
      );
    }

    // Retry briefly if simultaneous submissions collide on unique registrationNo
    let created = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const registrationNo = await generateRegistrationNo();
      try {
        created = await prisma.pmbRegistration.create({
          data: {
            registrationNo,
            academicYear: CURRENT_ACADEMIC_YEAR,
            childFullName: data.childFullName,
            childNickname: data.childNickname || null,
            gender: data.gender,
            birthPlace: data.birthPlace,
            birthDate: birthDateObj,
            targetGroup: data.targetGroup,
            parentName: data.parentName,
            parentRelation: data.parentRelation,
            whatsapp: data.whatsapp,
            address: data.address,
            status: "MENUNGGU_VERIFIKASI",
          },
          select: {
            registrationNo: true,
            academicYear: true,
            childFullName: true,
            targetGroup: true,
            status: true,
            createdAt: true,
          },
        });
        break;
      } catch (err: unknown) {
        const isUniqueError =
          typeof err === "object" &&
          err !== null &&
          "code" in err &&
          (err as { code?: string }).code === "P2002";
        if (!isUniqueError || attempt === 2) throw err;
      }
    }

    return NextResponse.json({ registration: created }, { status: 201 });
  } catch (error) {
    console.error("PMB create error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menyimpan pendaftaran. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
