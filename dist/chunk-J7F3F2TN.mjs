import {
  prisma
} from "./chunk-6VR3Y22B.mjs";
import {
  heroInclude,
  heroRelations,
  heroScalars
} from "./chunk-VNORP642.mjs";
import {
  createFormSchema
} from "./chunk-2SQB5VXF.mjs";

// src/routes/updateHero.ts
import z from "zod";
async function updateHero(app) {
  app.withTypeProvider().put("/forms/:id", {
    schema: {
      params: z.object({ id: z.string() }),
      body: createFormSchema
    }
  }, async (request, reply) => {
    const { id } = request.params;
    const data = request.body;
    const exists = await prisma.hero.findUnique({ where: { id }, select: { id: true } });
    if (!exists) {
      return reply.status(404).send({ message: "Hero not found" });
    }
    const [, , , , hero] = await prisma.$transaction([
      prisma.fobia.deleteMany({ where: { heroId: id } }),
      prisma.habilidade.deleteMany({ where: { heroId: id } }),
      prisma.inventario.deleteMany({ where: { heroId: id } }),
      prisma.talento.deleteMany({ where: { heroId: id } }),
      prisma.hero.update({
        where: { id },
        data: {
          ...heroScalars(data),
          ...heroRelations(data)
        },
        include: heroInclude
      })
    ]);
    return reply.status(200).send(hero);
  });
}

export {
  updateHero
};
