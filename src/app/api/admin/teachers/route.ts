import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const createTeacherSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username minimal 3 karakter.")
    .max(40)
    .regex(/^[a-zA-Z0-9._-]+$/, "Username hanya boleh huruf, angka, titik, atau garis bawah."),
  name: z.string().trim().min(2, "Nama lengkap wajib diisi."),
  password: z.string().min(6, "Kata sandi minimal 6 karakter."),
  role: z.enum(["ADMIN", "GURU"]).default("GURU"),
  jabatan: z.string().trim().max(100).optional().or(z.literal("")),
  rombel: z
    .enum(["Kelompok A-1", "Kelompok A-2", "Kelompok B"])
    .nullable()
    .optional()
    .or(z.literal("")),
});

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
  }

  const users = await prisma.user.findMany({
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
    orderBy: [{ role: "asc" }, { name: "asc" }],
  });

  return NextResponse.json({ users });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = createTeacherSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data akun tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const normalizedUsername = d.username.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { username: normalizedUsername } });
    if (existing) {
      return NextResponse.json(
        { error: `Username "${normalizedUsername}" sudah digunakan.` },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(d.password, 10);
    const user = await prisma.user.create({
      data: {
        username: normalizedUsername,
        name: d.name,
        passwordHash,
        role: d.role,
        jabatan: d.jabatan || null,
        rombel: d.rombel || null,
        isActive: true,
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

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    console.error("Create user error:", error);
    return NextResponse.json({ error: "Gagal membuat akun pengguna." }, { status: 500 });
  }
}
