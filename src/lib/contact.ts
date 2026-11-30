import { z } from 'zod'

/** Validation côté serveur du formulaire de contact. Les limites protègent aussi contre les abus. */
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9+().\s-]*$/),
  service: z.string().trim().max(60),
  message: z.string().trim().min(10).max(4000),
})

export type ContactField = 'name' | 'email' | 'phone' | 'message'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  /** Message général d'erreur, déjà traduit. */
  message?: string
  errors?: Partial<Record<ContactField, string>>
  /** Valeurs saisies, renvoyées pour ne pas vider le formulaire après une erreur. */
  values?: Record<'name' | 'email' | 'phone' | 'service' | 'message', string>
}

export const initialContactState: ContactState = { status: 'idle' }
