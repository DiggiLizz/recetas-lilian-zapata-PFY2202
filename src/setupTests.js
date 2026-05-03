// 1. todas las importaciones (suministros)
import { TextEncoder, TextDecoder } from 'util';
import '@testing-library/jest-dom';
import { server } from './mocks/server';

// 2. logica de inyeccion manual (preparacion de herramientas)
if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
}

if (typeof global.TextDecoder === 'undefined') {
  global.TextDecoder = TextDecoder;
}

// 3. ciclo de vida del servidor (Protocolo del laboratorio)
beforeAll(() => {
  server.listen();
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});