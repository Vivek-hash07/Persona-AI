const { HITESH_META, HITESH_SYSTEM_PROMPT } = require('./hitesh');
const { PIYUSH_META, PIYUSH_SYSTEM_PROMPT } = require('./piyush');

const PERSONAS = {
  hitesh: {
    meta: HITESH_META,
    systemPrompt: HITESH_SYSTEM_PROMPT,
  },
  piyush: {
    meta: PIYUSH_META,
    systemPrompt: PIYUSH_SYSTEM_PROMPT,
  },
};

function getPersona(id) {
  return PERSONAS[id] || null;
}

function listPersonas() {
  return Object.values(PERSONAS).map((p) => p.meta);
}

module.exports = { getPersona, listPersonas, PERSONAS };
