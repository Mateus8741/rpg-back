import {
  prisma
} from "./chunk-6VR3Y22B.mjs";
import {
  heroInclude
} from "./chunk-VNORP642.mjs";

// src/routes/getOneHero.ts
import z from "zod";
async function getOneHero(app) {
  app.withTypeProvider().get("/forms/:id", {
    schema: {
      params: z.object({
        id: z.string()
      })
    }
  }, async (request, reply) => {
    const { id } = request.params;
    const hero = await prisma.hero.findUnique({
      where: { id },
      include: heroInclude
    });
    if (!hero) {
      return reply.status(404).send({ message: "Hero not found" });
    }
    return reply.status(200).send(hero);
  });
}

export {
  getOneHero
};
