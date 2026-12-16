import {
  prisma
} from "./chunk-6VR3Y22B.mjs";
import {
  heroInclude
} from "./chunk-VNORP642.mjs";

// src/routes/getAllHeroes.ts
async function getAllHeroes(app) {
  app.get("/forms", async () => {
    const heroes = await prisma.hero.findMany({
      include: heroInclude
    });
    return heroes;
  });
}

export {
  getAllHeroes
};
