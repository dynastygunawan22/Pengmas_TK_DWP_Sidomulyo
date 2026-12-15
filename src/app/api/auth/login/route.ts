import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { setSessionCookie } from "@/lib/auth";

const loginSchema = z.object({
  username: z.string().trim().min(1, "Username wajib diisi."),
  password: z.string().min(1, "Kata sandi wajib diisi."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data login tidak valid." },
        { status: 400 }
      );
    }

    const username = parsed.data.username.toLowerCase();
    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Username atau kata sandi tidak sesuai." },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { error: "Akun ini sedang dinonaktifkan. Hubungi Admin sekolah." },
        { status: 403 }
      );
    }

    const validPassword = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!validPassword) {
      return NextResponse.json(
        { error: "Username atau kata sandi tidak sesuai." },
        { status: 401 }
      );
    }

    const role = user.role === "ADMIN" ? "ADMIN" : "GURU";
    const sessionPayload = {
      userId: user.id,
      username: user.username,
      name: user.name,
      role,
      jabatan: user.jabatan,
      rombel: user.rombel,
    } as const;

    await setSessionCookie(sessionPayload);

    return NextResponse.json({
      user: sessionPayload,
      redirectTo: role === "ADMIN" ? "/admin" : "/guru",
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses login." },
      { status: 500 }
    );
  }
}
