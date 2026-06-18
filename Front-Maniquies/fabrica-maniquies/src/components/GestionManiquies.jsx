import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';

export default function GestionManiquies() {
  const [maniquies, setManiquies] = useState([]);
  

  const cargarManiquies = () => {
    fetch('http://localhost:3000/maniqui')
      .then(res => res.json())
      .then(data => setManiquies(data))
  };

  useEffect(() => {
    cargarManiquies();
  }, []);

 const registrarManiqui = (e) => {
    e.preventDefault();

    const nuevoManiqui = {
      estado: "En Proceso" 
    };

    fetch('http://localhost:3000/maniqui', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(nuevoManiqui)
    })
    .then(res => {
      if (!res.ok) {
        throw new Error("Error en el servidor al crear maniquí");
      }
      return res.json();
    })
    .then((data) => {
      toast.success(`🎉 Orden de Trabajo Creada: Maniquí #${data.id} registrado "${data.estado}".`);
      cargarManiquies();
    })
    .catch(err => {
      console.error("Error al crear maniquí:", err);
      toast.error("No se pudo iniciar el nuevo maniquí. Revisá la consola del backend.");
    });
  };

  const eliminarManiqui = (id) => {
    if (!window.confirm(`¿Estás seguro de que querés eliminar el Maniquí #${id}?`)) return;

    fetch(`http://localhost:3000/maniqui/${id}`, {
      method: 'DELETE'
    })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "No se pudo eliminar el maniquí");
      }
      return data;
    })
    .then(() => {
      cargarManiquies(); 
    })
    .catch(err => {
      console.error("Error al eliminar:", err);
      toast.error(`⚠️ Operación Rechazada:\n\n${err.message}`);
    });
  };

  return (
    <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '12px', marginBottom: '24px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e0e0e0' }}>
      <Toaster position="top-right" reverseOrder={false} />
      <h2 style={{ margin: '0 0 16px 0', color: '#333' }}>🏭 Órdenes de Producción (Maniquíes)</h2>

      <form onSubmit={registrarManiqui} style={{ marginBottom: '24px', backgroundColor: '#f8fafc', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        <p style={{ margin: '0 0 12px 0', color: '#475569', fontSize: '14px' }}>
          Al presionar el botón se abrirá una nueva orden de fabricación en la línea de montaje. El maniquí se creará con un ID correlativo y en estado <strong>"En Proceso"</strong>.
        </p>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
          ➕ Iniciar Nuevo Maniquí
        </button>
      </form>

      <h3 style={{ fontSize: '16px', color: '#475569', marginBottom: '12px' }}>📋 Listado de Maniquies en Cinta</h3>
      <ul>
        {maniquies.map(m => (
          <li 
            key={m.id} 
            style={{ 
              marginBottom: '8px', 
              fontSize: '14px', 
              listStyleType: 'none', 
              padding: '8px 12px', 
              backgroundColor: '#f1f5f9', 
              borderRadius: '4px',
              display: 'flex',            
              justifyContent: 'space-between', 
              alignItems: 'center' 
            }}
          >
            <div>
              <strong>Maniquí #{m.id}</strong> - 
              <span style={{ color: m.estado === 'Terminado' ? '#16a34a' : '#ea580c', fontWeight: 'bold', marginLeft: '5px' }}>
                {m.estado || 'En Proceso'}
              </span>
            </div>

            <button 
              onClick={() => eliminarManiqui(m.id)}
              style={{ 
                padding: '4px 8px', 
                backgroundColor: '#ef4444', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: 'pointer', 
                fontWeight: 'bold', 
                fontSize: '12px' 
              }}
            >
              🗑️ Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}