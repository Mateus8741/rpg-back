// src/schemas/createFormSchema.ts
import { z } from "zod";
var num = z.coerce.number().min(0);
var text = z.coerce.string();
var createFormSchema = z.object({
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
  fobias: z.array(z.object({ monstro: z.string(), quantidade: num })).default([]),
  habilidade: z.array(z.object({ nome: z.string(), desgaste: num, custoMP: num })).default([]),
  inventario: z.array(z.object({ nome: z.string(), quantidade: num })).default([]),
  talentos: z.array(
    z.object({
      nome: z.string(),
      descricao: z.string().default(""),
      nivel: num
    })
  ).default([])
});

export {
  createFormSchema
};
