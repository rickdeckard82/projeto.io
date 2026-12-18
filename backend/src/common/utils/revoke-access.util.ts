import { PrismaService } from '../../prisma/prisma.service.js';

/**
 * Derruba as sessões, os dispositivos confiáveis e as chaves de API do usuário depois de uma troca
 * de senha — quem trocou por suspeita de roubo não pode deixar o invasor logado.
 * @param keepTokenHash - hash do refresh token da sessão atual, a única mantida (se informado)
 */
export function revokeUserAccess(prisma: PrismaService, userId: string, keepTokenHash?: string) {
  return prisma.$transaction([
    prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null, ...(keepTokenHash ? { tokenHash: { not: keepTokenHash } } : {}) },
      data: { revokedAt: new Date() },
    }),
    prisma.trustedDevice.deleteMany({ where: { userId } }),
    prisma.apiKey.deleteMany({ where: { userId } }),
  ]);
}
