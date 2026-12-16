import { FastifyInstance } from "fastify";
import { prisma } from "../prisma/prisma-client";
import { heroInclude } from "./heroData";

export async function getAllHeroes(app: FastifyInstance) {
  app.get("/forms", async () => {
    const heroes = await prisma.hero.findMany({
      include: heroInclude,
    });

    return heroes;
  });
}
