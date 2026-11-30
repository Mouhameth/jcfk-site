/**
 * Limite simple en mémoire : au plus `max` envois par `windowMs` et par adresse IP.
 * Elle vit dans le processus serveur ; sur un hébergement « serverless » à plusieurs
 * instances, elle freine les abus sans être une garantie stricte.
 */
const hits = new Map<string, number[]>()

export function isRateLimited(key: string, max = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) {
    hits.set(key, recent)
    return true
  }
  recent.push(now)
  hits.set(key, recent)

  // Nettoyage occasionnel pour ne pas laisser grossir la table.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(k)
    }
  }
  return false
}
