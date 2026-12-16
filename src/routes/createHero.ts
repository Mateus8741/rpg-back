import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { prisma } from "../prisma/prisma-client";
import { createFormSchema } from "../schemas/createFormSchema";
import { heroInclude, heroRelations, heroScalars } from "./heroData";

export async function createHero(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post("/forms", {
    schema: {
      body: createFormSchema,
    },
  }, async (request, reply) => {
    const data = request.body;

    const newHero = await prisma.hero.create({
      data: {
        ...heroScalars(data),
        ...heroRelations(data),
      },
      include: heroInclude,
    });

    reply.status(201).send(newHero);
  });
}
