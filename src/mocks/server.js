// inyeccion de herramientas basicas
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// anatomia de msw v1.x
const { setupServer } = require('msw/node');
const { handlers } = require('./handlers');

export const server = setupServer(...handlers);