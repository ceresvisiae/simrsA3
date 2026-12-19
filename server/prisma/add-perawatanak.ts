/** Tambah user perawatanak@medcore.local tanpa reset database. Jalankan: npm run add:perawatanak */
import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();
const PASSWORD = "PerawatAnak!7kQ2xv";

async function main() {
  const dept = await prisma.department.findUnique({ where: { code: "PED" } });
  if (!dept) throw new Error("Poli Anak (kode PED) tidak ditemukan.");
  const passwordHash = await bcrypt.hash(PASSWORD, 10);
  await prisma.user.upsert({
    where: { email: "perawatanak@medcore.local" },
    update: { role: Role.DEPT_VIEWER, departmentId: dept.id, passwordHash, isActive: true },
    create: { name: "Perawat Poli Anak", email: "perawatanak@medcore.local", passwordHash, role: Role.DEPT_VIEWER, departmentId: dept.id },
  });
  console.log("OK: perawatanak@medcore.local, sandi:", PASSWORD);
}
main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
