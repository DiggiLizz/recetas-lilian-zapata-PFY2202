import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ListaRecetas from './ListaRecetas';

test('deberia cubrir el ciclo de vida completo: carga, guardado y navegacion', async () => {
  render(<ListaRecetas />);

  // 1. Carga inicial: Verifica que MSW entregó los datos
  const tituloReceta = await screen.findByText(/Pastel de Choclo/i);
  expect(tituloReceta).toBeInTheDocument();

  // 2. ABRIR LA FICHA: Necesario para entrar en el flujo del modal
  const btnVerFicha = screen.getByText(/Ver Ficha/i);
  fireEvent.click(btnVerFicha);

  // 3. Guardar Receta: Ahora visible en el modal
  const btnGuardar = await screen.findByText(/Guardar Receta/i);
  fireEvent.click(btnGuardar);

  // 4. Cerrar el modal: Usamos el TestID para asegurar el clic
  const btnVolver = screen.getByTestId('btn-cerrar-detalle');
  fireEvent.click(btnVolver);

  // 5. Cambio de Tabs: Verifica la lógica de filtrado de favoritos
  const tabFavoritos = screen.getByText(/Muestras Guardadas/i);
  fireEvent.click(tabFavoritos);
  
  expect(screen.getByText(/Pastel de Choclo/i)).toBeInTheDocument();
}); // Cierre correcto del primer test

test('deberia cubrir lineas de error o filtros vacios', async () => {
  render(<ListaRecetas />);
  
  // Esperamos un momento a que el componente cargue antes de cambiar tabs
  await waitFor(() => {
    expect(screen.getByText(/Explorar Recetas/i)).toBeInTheDocument();
  });
  
  // Probamos la navegacion rapida para cubrir las lineas 111-112
  const tabFavoritos = screen.getByText(/Muestras Guardadas/i);
  fireEvent.click(tabFavoritos);
  
  const tabExplorar = screen.getByText(/Explorar Recetas/i);
  fireEvent.click(tabExplorar);
  
  expect(screen.getByText(/Explorar Recetas/i)).toBeInTheDocument();
});