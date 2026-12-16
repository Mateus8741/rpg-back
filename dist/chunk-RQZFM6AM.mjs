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

// src/routes/createHero.ts
async function createHero(app) {
  app.withTypeProvider().post("/forms", {
    schema: {
      body: createFormSchema
    }
  }, async (request, reply) => {
    const data = request.body;
    const newHero = await prisma.hero.create({
      data: {
        ...heroScalars(data),
        ...heroRelations(data)
      },
      include: heroInclude
    });
    reply.status(201).send(newHero);
  });
}

export {
  createHero
};
