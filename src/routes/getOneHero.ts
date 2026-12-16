import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import z from "zod";
import { prisma } from "../prisma/prisma-client";
import { heroInclude } from "./heroData";

export async function getOneHero(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().get("/forms/:id", {
    schema: {
      params: z.object({
        id: z.string(),
      }),
    },
  }, async (request, reply) => {
    const { id } = request.params;

    const hero = await prisma.hero.findUnique({
      where: { id },
      include: heroInclude,
    });

    if (!hero) {
      return reply.status(404).send({ message: "Hero not found" });
    }

    return reply.status(200).send(hero);
  });
}
