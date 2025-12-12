import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavigationBar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import Pacientes from './pages/Pacientes';
import PacienteForm from './pages/PacienteForm';
import Configuracion from './pages/Configuracion';
import Expedientes from './pages/Expedientes';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/*" element={
            <ProtectedRoute>
              <NavigationBar />
              <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/pacientes" element={<Pacientes />} />
                <Route path="/pacientes/nuevo" element={<PacienteForm />} />
                <Route path="/pacientes/:id/editar" element={<PacienteForm />} />
                <Route path="/configuracion" element={<Configuracion />} />
                <Route path="/expedientes" element={<Expedientes />} />
              </Routes>
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
