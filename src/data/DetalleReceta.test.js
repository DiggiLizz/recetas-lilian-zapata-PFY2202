import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import DetalleReceta from './DetalleReceta';

test('deberia alcanzar cobertura total en el detalle de receta', async () => {
  const recetaMock = { id: '1', titulo: 'Pastel de Choclo' };
  const mockCerrar = jest.fn();

  render(<DetalleReceta receta={recetaMock} onCerrar={mockCerrar} />);

  // 1. Esperamos que el laboratorio (GraphQL) entregue los datos
  await waitFor(() => {
    expect(screen.getByText(/45 min/i)).toBeInTheDocument();
  });

  // 2. Estímulo directo al botón de cerrar usando su ID de prueba
  // Probamos con el botón de la esquina (X) que suele ser la línea 29
  const btnCerrarEsquina = screen.getByText('×'); 
  fireEvent.click(btnCerrarEsquina);
  
  // 3. Verificamos la respuesta del sistema
  expect(mockCerrar).toHaveBeenCalled();
});