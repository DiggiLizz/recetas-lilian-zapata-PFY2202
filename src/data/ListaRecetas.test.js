import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ListaRecetas from './ListaRecetas';

// 1. Sincronización del Mock de Error
const mockFetchError = () => {
  global.fetch = jest.fn(() =>
    Promise.reject(new Error("Problemas al cargar recetas (Error Api)"))
  );
};

describe('Auditoría Integral - ListaRecetas', () => {
  
  test('debería cubrir el ciclo de vida completo y la gestión de muestras', async () => {
    render(<ListaRecetas />);

    // 1. Carga Inicial y Ver Ficha (Cubre renderizado inicial)
    await waitFor(() => {
      expect(screen.getByText(/Pastel De Choclo/i)).toBeInTheDocument();
    });

    const botonesVer = screen.getAllByText(/Ver Ficha/i);
    fireEvent.click(botonesVer[0]);
    
    // 2. Guardar Receta (Activa setGuardadas - Línea 30 aprox)
    const btnGuardar = await screen.findByText(/Guardar Receta/i);
    fireEvent.click(btnGuardar);

    // 3. Navegación a Guardados (Activa renderizado de pestaña - Líneas 93-120)
    const tabGuardados = screen.getByText(/Muestras Guardadas/i);
    fireEvent.click(tabGuardados);
    expect(screen.getByText(/Banco De Muestras Guardadas/i)).toBeInTheDocument();

    // 4. Ver Detalles desde Guardados (CRÍTICO: Cubre la lógica de búsqueda en línea 46 y renderizado 113)
    // Buscamos el botón "Detalles" que aparece solo en la pestaña de guardados
    const btnDetalles = screen.getByText(/Detalles/i);
    fireEvent.click(btnDetalles);
    
    // Verificamos que el modal se abre (puedes buscar el título del modal)
    expect(await screen.findByText(/Ficha Clínica Detallada/i)).toBeInTheDocument();
    
    // Cerramos el modal para poder descartar (Cubre lógica de alCerrar)
    const btnCerrar = screen.getByText('×');
    fireEvent.click(btnCerrar);

    // 5. Eliminar Muestra (Cubre la función eliminarGuardada - Línea 96)
    const btnDescartar = screen.getByText(/Descartar/i);
    fireEvent.click(btnDescartar);

    expect(screen.getByText(/No hay suministros registrados/i)).toBeInTheDocument();
  });

  test('debería mostrar error cuando la API falla (Cobertura línea 50)', async () => {
    mockFetchError();
    render(<ListaRecetas />);
    
    // findByTestId asegura que esperamos a que el estado de error se renderice
    const mensajeError = await screen.findByTestId('error-message');
    expect(mensajeError).toBeInTheDocument();
    expect(mensajeError).toHaveTextContent(/Problemas al cargar recetas/i);
  });
});