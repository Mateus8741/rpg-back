// src/routes/heroData.ts
var heroInclude = {
  fobias: true,
  habilidade: true,
  inventario: true,
  talentos: true
};
function heroScalars(data) {
  return {
    nome: data.nome,
    level: data.level,
    exp: data.exp,
    gold: data.gold,
    maxAtk: data.maxAtk,
    maxDef: data.maxDef,
    hp: data.hp,
    mp: data.mp,
    forca: data.forca,
    agilidade: data.agilidade,
    destreza: data.destreza,
    constituicao: data.constituicao,
    inteligencia: data.inteligencia,
    cabeca: data.cabeca,
    peito: data.peito,
    luvas: data.luvas,
    botas: data.botas,
    armaEsquerda: data.armaEsquerda,
    armaDireita: data.armaDireita
  };
}
function heroRelations(data) {
  return {
    fobias: { create: data.fobias.map(({ monstro, quantidade }) => ({ monstro, quantidade })) },
    habilidade: { create: data.habilidade.map(({ nome, desgaste, custoMP }) => ({ nome, desgaste, custoMP })) },
    inventario: { create: data.inventario.map(({ nome, quantidade }) => ({ nome, quantidade })) },
    talentos: { create: data.talentos.map(({ nome, descricao, nivel }) => ({ nome, descricao, nivel })) }
  };
}

export {
  heroInclude,
  heroScalars,
  heroRelations
};
