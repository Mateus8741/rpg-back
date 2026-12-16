import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import z from "zod";
import { prisma } from "../prisma/prisma-client";
import { createFormSchema } from "../schemas/createFormSchema";
import { heroInclude, heroRelations, heroScalars } from "./heroData";

export async function updateHero(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().put("/forms/:id", {
    schema: {
      params: z.object({ id: z.string() }),
      body: createFormSchema,
    },
  }, async (request, reply) => {
    const { id } = request.params;
    const data = request.body;

    const exists = await prisma.hero.findUnique({ where: { id }, select: { id: true } });

    if (!exists) {
      return reply.status(404).send({ message: "Hero not found" });
    }

    // Substitui as listas (fobias, habilidades, inventário, talentos) pelas enviadas
    const [, , , , hero] = await prisma.$transaction([
      prisma.fobia.deleteMany({ where: { heroId: id } }),
      prisma.habilidade.deleteMany({ where: { heroId: id } }),
      prisma.inventario.deleteMany({ where: { heroId: id } }),
      prisma.talento.deleteMany({ where: { heroId: id } }),
      prisma.hero.update({
        where: { id },
        data: {
          ...heroScalars(data),
          ...heroRelations(data),
        },
        include: heroInclude,
      }),
    ]);

    return reply.status(200).send(hero);
  });
}
