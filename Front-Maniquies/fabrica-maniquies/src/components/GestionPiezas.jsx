import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';

export default function GestionPiezas() {
  const [piezas, setPiezas] = useState([]);
  const [tipos, setTipos] = useState([]);

  const [tipoID, setTipoID] = useState('');
  const [stock, setStock] = useState('');
  const [nroSerie, setNroSerie] = useState('');
  const [material, setMaterial] = useState('');
  const [color, setColor] = useState('');
  const [lado, setLado] = useState('');
  const [talle, setTalle] = useState('');

  console.log("Estado actual de TIPOS en React:", tipos);
  console.log("Estado actual de PIEZAS en React:", piezas);

  const cargarDatos = () => {
    fetch('http://localhost:3000/pieza')
      .then(res => res.json())
      .then(data => setPiezas(data))
      .catch(err => console.error("Error al cargar piezas:", err));

    fetch('http://localhost:3000/pieza/tipos')
      .then(res => res.json())
      .then(data => setTipos(data))
      .catch(err => console.error("Error al cargar tipos:", err));
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const manejarCambioTipo = (idSeleccionado) => {
    setTipoID(idSeleccionado);
    
    const tipoSelected = tipos.find(t => {
      const id = t.TipoID || t.tipoID || t.id || t.tipoid;
      return String(id) === String(idSeleccionado);
    });
    
    const nombreTipo = tipoSelected?.Nombre_Tipo || tipoSelected?.nombre_tipo || tipoSelected?.nombre || tipoSelected?.NombreTipo || '';
    const nombreMinuscula = nombreTipo.toLowerCase();

    if (nombreMinuscula === 'torso' || nombreMinuscula === 'cabeza') {
      setLado('Centro');
    } else {
      setLado(''); // Fuerza a elegir Izquierda o Derecha para brazos/piernas
    }
  };  

  const guardarPieza = (e) => {
    e.preventDefault();
    
    //  Validamos solo Tipo y Material
    if (!tipoID || !material) {
      return toast.error("Por favor, selecciona el Tipo de Pieza y completa el Material");
    }

    let prefijo = "PZ";
    if (tipoID === '1') prefijo = "CAB"; // Cabeza
    if (tipoID === '2') prefijo = "TOR"; // Torso
    if (tipoID === '3') prefijo = lado === 'Izquierda' ? "BR-IZQ" : "BR-DER"; // Brazo
    if (tipoID === '4') prefijo = lado === 'Izquierda' ? "PR-IZQ" : "PR-DER"; // Pierna

    const numeroUnico = Math.floor(1000 + Math.random() * 9000); 
    const nroSerieGenerado = `${prefijo}-${numeroUnico}`; // Ej: BR-IZQ-5432

    const nuevaPieza = {
        tipoID: tipoID,
        nroSerie: nroSerieGenerado, 
        material: material,
        color: color || 'Blanco', 
        lado: (tipoID === '1' || tipoID === '2') ? 'Centro' : lado,        
        talle: talle || 'M',      
        stock: Number(stock) || 0 
    };

    fetch('http://localhost:3000/pieza', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevaPieza)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error al guardar la pieza');
        }
        return response.json();
    })
    .then(() => {
        toast.success(`¡Pieza registrada con éxito! Serie generada: ${nroSerieGenerado}`);
        cargarDatos(); 
        
        setTipoID('');
        setNroSerie('');
        setMaterial('');
        setStock('');
        setColor('');
        setLado('');
        setTalle('');
    })
    .catch(error => {
        console.error("Hubo un error:", error);
        toast.error("No se pudo guardar la pieza");
    });
};

  const eliminarPieza = (id) => {
  toast((t) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '4px' }}>
      <span style={{ fontWeight: '500', color: '#334155' }}>
        ¿Estás seguro de que querés eliminar esta pieza? 🗑️
      </span>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button 
          onClick={() => toast.dismiss(t.id)} 
          style={{ padding: '5px 10px', backgroundColor: '#e2e8f0', color: '#475569', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
        >
          Cancelar
        </button>
        
        <button 
          onClick={() => {
            toast.dismiss(t.id);
            
            fetch(`http://localhost:3000/pieza/${id}`, {
              method: 'DELETE'
            })
            .then(async (res) => {
              const data = await res.json();
              if (!res.ok) throw new Error(data.error || "No se pudo eliminar");
              return data;
            })
            .then((data) => {
              toast.success(data.mensaje || "Pieza eliminada correctamente.");
              cargarDatos(); 
            })
            .catch(err => {
              console.error("Error al eliminar:", err);
              toast.error(`⚠️ Operación Rechazada:\n\n${err.message}`);
            });

          }} 
          style={{ padding: '5px 10px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
        >
          Eliminar
        </button>
      </div>
    </div>
  ), {
    duration: Infinity, 
    position: 'top-center', 
  });
};
  return (
    <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '12px', marginBottom: '24px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e0e0e0' }}>
      <Toaster position="top-right" reverseOrder={false} />
      <h2 style={{ margin: '0 0 16px 0', color: '#333' }}>🧩 Gestión de Piezas de Maniquíes</h2>

      <form onSubmit={guardarPieza} style={{ display: 'grid', gap: '15px', marginBottom: '24px', backgroundColor: '#f8fafc', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '16px', color: '#475569' }}>Registrar Nueva Pieza</h3>
        
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <div style={{ display: 'grid', gap: '5px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#64748b' }}>Tipo de Pieza (*):</label>
            <select value={tipoID} onChange={(e) => manejarCambioTipo(e.target.value)} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '160px' }}>
              <option value="">-- Seleccionar --</option>
              <option value="1">Cabeza</option>
              <option value="2">Torso</option>
              <option value="3">Brazo</option>
              <option value="4">Pierna</option>
            </select>
          </div>

          <div style={{ display: 'grid', gap: '5px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#64748b' }}>Nro. Serie:</label>
            <input 
              type="text" 
              value="Autogenerado" 
              disabled 
              style={{ 
                padding: '8px', 
                borderRadius: '6px', 
                border: '1px solid #cbd5e1', 
                backgroundColor: '#e2e8f0', 
                color: '#64748b',
                fontWeight: '500',
                width: '140px',
                textAlign: 'center'
              }} 
            />    
          </div>

          <div style={{ display: 'grid', gap: '5px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#64748b' }}>Material (*):</label>
            <select 
              value={material} 
              onChange={(e) => setMaterial(e.target.value)} 
              style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '160px' }}
              required
            >
              <option value="">-- Seleccionar --</option>
              <option value="Plástico">Plástico</option>
              <option value="Madera">Madera</option>
              <option value="Metal">Metal</option>
            </select>
          </div>
        </div> {/* Cierre correcto Fila 1 */}

        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <div style={{ display: 'grid', gap: '5px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#64748b' }}>Stock Inicial:</label>
            <input type="number" min="1" max="999" value={stock} onChange={(e) => setStock(e.target.value)} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '90px' }} />
          </div>

          <div style={{ display: 'grid', gap: '5px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#64748b' }}>Color:</label>
            <select 
              value={color} 
              onChange={(e) => setColor(e.target.value)} 
              style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '110px' }}
            >
              <option value="Blanco">Blanco</option>
              <option value="Negro">Negro</option>
            </select>
          </div>

          <div style={{ display: 'grid', gap: '5px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#475569' }}>Lado / Ubicación:</label>
            {(tipoID === '1' || tipoID === '2') ? (
              <input 
                type="text" 
                value="Centro" 
                disabled 
                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#e2e8f0', color: '#475569', fontWeight: 'bold', width: '150px' }} 
              />
            ) : (
              <select 
                value={lado} 
                onChange={(e) => setLado(e.target.value)}
                disabled={!tipoID} 
                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '150px', backgroundColor: !tipoID ? '#e2e8f0' : '#fff' }}
              >
                <option value="">-- Seleccione --</option>
                <option value="Izquierda">Izquierda</option>
                <option value="Derecha">Derecha</option>
              </select>
            )}
          </div>

          <div style={{ display: 'grid', gap: '5px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#64748b' }}>Talle (*):</label>
            <select 
              value={talle} 
              onChange={(e) => setTalle(e.target.value)} 
              style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '140px' }}
              required
            >
              <option value="">-- Seleccionar --</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
            </select>
          </div>
        </div> {/* Cierre correcto Fila 2 */}

        <button type="submit" style={{ padding: '10px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
          Guardar Pieza
        </button>
      </form>

      {/* Tabla de resultados */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
              <th style={{ padding: '12px' }}>Tipo de Pieza</th> 
              <th style={{ padding: '12px' }}>Nro Serie</th>
              <th style={{ padding: '12px' }}>Material</th>
              <th style={{ padding: '12px' }}>Color</th>
              <th style={{ padding: '12px' }}>Lado</th>
              <th style={{ padding: '12px' }}>Talle</th>
              <th style={{ padding: '12px' }}>Stock</th>
              <th style={{ padding: '12px' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {piezas.map((p) => {
              const idReal = p.id || p.PiezaID;
              const nombreReal = p.nombre || p.Nombre_Tipo || 'Desconocido';
              const nroSerieReal = p.nroSerie || p.Numero_Serie || 'S/N';
              const materialReal = p.material || p.Material || '-';
              const colorReal = p.color || p.Color || 'Blanco';
              const ladoReal = p.lado || p.Lado || 'Centro'; 
              const talleReal = p.talle || p.Talle || 'M';
              const stockReal = p.stock !== undefined ? p.stock : (p.Stock_Disponible || 0);

              return (
                <tr key={idReal} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '12px', fontWeight: 'bold', color: '#1e293b' }}>{nombreReal}</td>
                  <td style={{ padding: '12px' }}>{nroSerieReal}</td>
                  <td style={{ padding: '12px' }}>{materialReal}</td>
                  <td style={{ padding: '12px' }}>{colorReal}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ backgroundColor: '#f1f5f9', padding: '3px 6px', borderRadius: '4px', fontSize: '13px', fontWeight: '500' }}>
                      {ladoReal}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>{talleReal}</td>
                  <td style={{ padding: '12px', fontWeight: 'bold', color: '#059669' }}>{stockReal} u.</td>
                  <td style={{ padding: '12px' }}>
                    <button 
                      onClick={() => eliminarPieza(idReal)} 
                      style={{ padding: '6px 10px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}