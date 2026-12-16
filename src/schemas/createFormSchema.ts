import { z } from 'zod'

// O front envia números (Number(...)) e o formulário antigo enviava strings:
// aceitamos os dois formatos.
const num = z.coerce.number().min(0)
const text = z.coerce.string()

export const createFormSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(3).max(20),
  level: num,
  exp: num,
  gold: num,
  maxAtk: num,
  maxDef: num,

  cabeca: z.string(),
  peito: z.string(),
  luvas: z.string(),
  botas: z.string(),
  armaEsquerda: z.string(),
  armaDireita: z.string(),

  hp: num,
  mp: num,
  forca: text,
  agilidade: text,
  destreza: text,
  constituicao: text,
  inteligencia: text,

  fobias: z
    .array(z.object({ monstro: z.string(), quantidade: num }))
    .default([]),

  habilidade: z
    .array(z.object({ nome: z.string(), desgaste: num, custoMP: num }))
    .default([]),

  inventario: z
    .array(z.object({ nome: z.string(), quantidade: num }))
    .default([]),

  talentos: z
    .array(
      z.object({
        nome: z.string(),
        descricao: z.string().default(''),
        nivel: num,
      }),
    )
    .default([]),
})

export type CreateFormSchema = z.infer<typeof createFormSchema>
