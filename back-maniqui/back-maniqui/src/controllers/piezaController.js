import db from'../config/db.js';

export const getPiezas = async (req, res) => {
    try {
        const query = `
            SELECT 
                p.PiezaID AS id,
                p.TipoID AS TipoID,           
                tp.Nombre_Tipo AS nombre,      
                p.Numero_Serie AS nroSerie,    
                p.Material AS material,        
                p.Color AS color,              
                p.Lado AS lado,                
                p.Talle AS talle,              
                p.Stock_Disponible AS stock    
            FROM Pieza p
            JOIN TipoPieza tp ON p.TipoID = tp.TipoID
        `;
        
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (error) {
        console.error("Error al obtener piezas:", error);
        res.status(500).json({ error: 'Error al obtener las piezas de la base de datos' });
    }
};

export const createPieza = async (req, res) => {
    const { tipoID, nroSerie, material, stock, color, lado, talle } = req.body;

    if (!tipoID || !nroSerie || !material) {
        return res.status(400).json({ error: 'Faltan campos obligatorios (tipoID, nroSerie, material)' });
    }

    try {
        const query = `
            INSERT INTO Pieza (TipoID, Numero_Serie, Material, Color, Lado, Talle, Stock_Disponible)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        const [result] = await db.query(query, [
            tipoID, 
            nroSerie, 
            material, 
            color || 'Blanco', 
            lado || 'Centro', 
            talle || 'M', 
            stock !== undefined ? Number(stock) : 0
        ]);

        res.status(201).json({ 
            message: 'Pieza registrada con éxito', 
            id: result.insertId 
        });

    } catch (error) {
        console.error("Error al crear pieza:", error);
        res.status(500).json({ error: 'Error en el servidor al guardar la pieza en la base de datos' });
    }
};

export const getTiposPieza = async (req, res) => {
    try {
        const query = `SELECT TipoID, Nombre_Tipo FROM TipoPieza`;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (error) {
        console.error("Error al obtener tipos:", error);
        res.status(500).json({ error: 'Error al obtener los tipos de pieza' });
    }
};

export const deletePieza = async (req, res) => {
    const { id } = req.params; // Captura el ID que viene en la URL
    try {
        const query = 'DELETE FROM Pieza WHERE PiezaID = ?';
        const [result] = await db.query(query, [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'No se encontró la pieza solicitada.' });
        }

        res.json({ message: 'Pieza eliminada correctamente de la base de datos' });
    } catch (error) {
        console.error("Error al intentar eliminar la pieza:", error);
        
        if (error.code === 'ER_ROW_IS_REFERENCED_2' || error.errno === 1451) {
            return res.status(400).json({ 
                error: 'No se puede eliminar la pieza porque está siendo utilizada en el ensamblaje de un maniquí activo.' 
            });
        }
        
        res.status(500).json({ error: 'Error interno al intentar eliminar la pieza.' });
    }
};

 
