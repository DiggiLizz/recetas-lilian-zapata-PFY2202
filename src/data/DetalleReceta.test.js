import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import DetalleReceta from './DetalleReceta';

const recetaMock = {
  id: 1,
  titulo: "Pastel De Choclo",
  detalle: { ingredientes: ["Choclo"], preparacion: ["Cocer"], tiempo: "60 Min" }
};

test('deberia alcanzar cobertura total en el detalle de receta', async () => {
  const mockOnGuardar = jest.fn();
  const mockAlCerrar = jest.fn();

  render(
    <DetalleReceta 
      idReceta={1} 
      recetaCompleta={recetaMock} 
      onGuardar={mockOnGuardar} 
      alCerrar={mockAlCerrar} 
    />
  );

  // 1. sincronizacion: se busca 60 Min 
  await waitFor(() => {
    expect(screen.getByText(/60 Min/i)).toBeInTheDocument();
  });

  // 2. cubrir linea 76 (Cierre)
  const btnVolver = screen.getByTestId('btn-cerrar-detalle');
  fireEvent.click(btnVolver);
  expect(mockAlCerrar).toHaveBeenCalled();

  // 3. cubrir linea de guardado
  const btnGuardar = screen.getByText(/Guardar Receta/i);
  fireEvent.click(btnGuardar);
  expect(mockOnGuardar).toHaveBeenCalled();
});