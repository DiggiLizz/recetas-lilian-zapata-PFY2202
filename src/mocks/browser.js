import { setupWorker } from 'msw';
import { handlers } from './handlers';

// Esta es la forma correcta para la version 1.3.2
export const worker = setupWorker(...handlers);