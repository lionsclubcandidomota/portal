import assert from 'node:assert/strict';

globalThis.document = {
  querySelector: () => null,
  getElementById: () => null
};

const { state } = await import('../assets/js/modules/core.js');
const { appointments } = await import('../assets/js/modules/model.js');

state.data = {
  events: [{ id: 'ev-1', name: 'Campanha', date: '2026-12-08', time: '09:00' }],
  meetings: [{ id: 'mt-1', theme: 'Reunião', date: '2026-12-09', time: '19:00' }],
  trainings: [{ id: 'tr-1', title: 'Formação de dirigentes', date: '2026-12-10', time: '20:00', details: 'Capacitação' }]
};

const rows = appointments();
assert.deepEqual(rows.map(item => item.type), ['event', 'meeting', 'training']);
assert.equal(rows[2].title, 'Formação de dirigentes');
assert.equal(rows[2].details, 'Capacitação');

state.data = { events: [], meetings: [] };
assert.deepEqual(appointments(), [], 'coleção trainings ausente deve ser aceita sem erro');

console.log('Treinamentos públicos validados: listagem, categoria, detalhes e compatibilidade com coleção ausente.');
