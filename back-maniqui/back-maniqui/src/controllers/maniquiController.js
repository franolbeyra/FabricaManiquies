import db from'../config/db.js';

export const getManiquies = async (req, res) => {
    try {
        const query = `
            SELECT 
                m.ManiquiID AS id,
                m.Estado_De_Produccion AS estado,
                e.PiezaID AS id_pieza,
                tp.Nombre_Tipo AS nombre_pieza,
                e.Cantidad_Usada AS cantidad
            FROM Maniqui m
            LEFT JOIN Ensamblaje e ON m.ManiquiID = e.ManiquiID
            LEFT JOIN Pieza p ON e.PiezaID = p.PiezaID
            LEFT JOIN TipoPieza tp ON p.TipoID = tp.TipoID
        `;

        const [rows] = await db.query(query);

        const maniquiesMap = {};

        rows.forEach(row => {
            if (!maniquiesMap[row.id]) {
                maniquiesMap[row.id] = {
                    id: row.id,
                    ManiquiID: row.id, // Doble mapeo defensivo para blindar el front
                    nombre: `Maniquí N° ${row.id}`,
                    estado: row.estado || 'En Proceso',
                    piezas: []
                };
            }
            
            if (row.id_pieza) {
                maniquiesMap[row.id].piezas.push({
                    id_pieza: row.id_pieza,
                    nombre: row.nombre_pieza,
                    cantidad: row.cantidad
                });
            }
        });

        const resultadoFinal = Object.values(maniquiesMap);
        res.json(resultadoFinal);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener los maniquíes de la base de datos' });
    }
};

export const createManiqui = async (req, res) => {
    try {
        const { estado } = req.body;

        const query = `
            INSERT INTO Maniqui (Estado_De_Produccion) 
            VALUES (?)
        `;

        const estadoFinal = estado || 'En Proceso';
        const [result] = await db.query(query, [estadoFinal]);

        res.status(201).json({ 
            mensaje: 'Maniquí creado con éxito', 
            id: result.insertId,
            estado: estadoFinal
        });

    } catch (error) {
        console.error("Error al crear maniquí:", error);
        res.status(500).json({ error: 'Error al registrar el maniquí en la base de datos' });
    }
};

export const deleteManiqui = async (req, res) => {
    const connection = await db.getConnection();
    
    try {
        const { id } = req.params;

        await connection.beginTransaction();

        const [piezasEncastradas] = await connection.query(
            `SELECT PiezaID, Cantidad_Usada FROM Ensamblaje WHERE ManiquiID = ?`,
            [id]
        );

        for (const item of piezasEncastradas) {
            await connection.query(
                `UPDATE Pieza 
                 SET Stock_Disponible = Stock_Disponible + ? 
                 WHERE PiezaID = ?`,
                [item.Cantidad_Usada || 1, item.PiezaID]
            );
        }

        await connection.query(
            `DELETE FROM Ensamblaje WHERE ManiquiID = ?`,
            [id]
        );

        const [result] = await connection.query(
            `DELETE FROM Maniqui WHERE ManiquiID = ?`,
            [id]
        );

        if (result.affectedRows === 0) {
            await connection.rollback();
            return res.status(404).json({ error: 'No se encontró el maniquí operativo en el sistema' });
        }

        await connection.commit();
        res.json({ mensaje: `Maniquí #${id} eliminado y piezas devueltas al inventario con éxito.` });

    } catch (error) {
        await connection.rollback();
        console.error("Error en la transacción al eliminar maniquí:", error);
        res.status(500).json({ error: 'No se pudo eliminar el maniquí. Error interno de transacciones.' });
    } finally {
        connection.release();
    }
};

