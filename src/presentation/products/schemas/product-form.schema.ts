import { z } from 'zod';

import { Gender, Size } from '@/core/product';

/** Convierte un string numérico a number; devuelve NaN si no lo es. */
const toNumber = (value: string) => (value.trim() === '' ? NaN : Number(value));

export const productFormSchema = z.object({
  title: z.string().trim().min(1, 'El título es obligatorio'),
  slug: z.string().trim().min(1, 'El slug es obligatorio'),
  description: z.string().trim(),
  price: z
    .string()
    .trim()
    .min(1, 'El precio es obligatorio')
    .refine((v) => Number.isFinite(toNumber(v)) && toNumber(v) >= 0, 'Ingresa un precio válido')
    .transform(toNumber),
  stock: z
    .string()
    .trim()
    .min(1, 'El stock es obligatorio')
    .refine(
      (v) => Number.isInteger(toNumber(v)) && toNumber(v) >= 0,
      'Ingresa un stock entero válido',
    )
    .transform(toNumber),
  sizes: z.array(z.enum(Size)),
  gender: z.enum(Gender).nullable(),
});

/** Valores tal como están en el formulario (strings para los inputs numéricos). */
export type ProductFormInput = z.input<typeof productFormSchema>;
/** Valores validados que recibe `onSubmit` (números ya convertidos). */
export type ProductFormValues = z.output<typeof productFormSchema>;
