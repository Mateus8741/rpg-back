import {
  createHero
} from "./chunk-RQZFM6AM.mjs";
import {
  getAllHeroes
} from "./chunk-24NRTER6.mjs";
import {
  getOneHero
} from "./chunk-IA2Z4BX7.mjs";
import {
  updateHero
} from "./chunk-J7F3F2TN.mjs";
import "./chunk-6VR3Y22B.mjs";
import "./chunk-VNORP642.mjs";
import "./chunk-2SQB5VXF.mjs";

// src/server.ts
import fastifyCors from "@fastify/cors";
import fastify from "fastify";
import { serializerCompiler, validatorCompiler } from "fastify-type-provider-zod";
var app = fastify().withTypeProvider();
app.register(fastifyCors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
});
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);
app.register(createHero);
app.register(getAllHeroes);
app.register(getOneHero);
app.register(updateHero);
app.listen({ port: 3100, host: "0.0.0.0" }).then(() => {
  console.log("Server is running on port 3100");
});
