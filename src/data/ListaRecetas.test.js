import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ListaRecetas from './ListaRecetas';

// Mock del fetch para cubrir líneas 19, 23 y 24
const mockFetchError = () => {
  global.fetch = jest.fn(() =>
    Promise.reject(new Error("Paciente Con Cuadro Febril (Error Api)"))
  );
};

describe('Auditoría Integral - ListaRecetas', () => {
  
  test('debería cubrir el ciclo de vida completo y la gestión de muestras', async () => {
    render(<ListaRecetas />);

    // 1. Carga Inicial
    await waitFor(() => {
      expect(screen.getByText(/Pastel De Choclo/i)).toBeInTheDocument();
    });

    // 2. Abrir Ficha y Guardar (Cubre lógica de guardado)
    const botonesVer = screen.getAllByText(/Ver Ficha/i);
    fireEvent.click(botonesVer[0]);
    
    // Esperamos que aparezca el modal y pulsamos Guardar
    const btnGuardar = await screen.findByText(/Guardar Receta/i);
    fireEvent.click(btnGuardar);

    // 3. Navegación y Gestión del Banco (Cubre líneas 93-127)
    const tabGuardados = screen.getByText(/Muestras Guardadas/i);
    fireEvent.click(tabGuardados);
    
    // Verificamos que esté en el banco
    expect(screen.getByText(/Banco De Muestras Guardadas/i)).toBeInTheDocument();

    // 4. ELIMINAR MUESTRA (Acción crítica para el coverage)
    const btnDescartar = screen.getByText(/Descartar/i);
    fireEvent.click(btnDescartar);

    // Verificamos el mensaje de lista vacía
    expect(screen.getByText(/No hay suministros registrados/i)).toBeInTheDocument();
  });

  test('debería mostrar error cuando la API falla (Cobertura líneas 19-24)', async () => {
    mockFetchError();
    render(<ListaRecetas />);
    
    const mensajeError = await screen.findByTestId('error-message');
    expect(mensajeError).toBeInTheDocument();
    expect(mensajeError).toHaveTextContent(/Problemas al cargar recetas/i);
  });
});