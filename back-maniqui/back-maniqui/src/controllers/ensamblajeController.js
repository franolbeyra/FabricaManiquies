import db from'../config/db.js';

export const ensamblarPieza = async (req, res) => {
    const { maniquiID, piezaID } = req.body;

    if (!maniquiID || !piezaID) {
        return res.status(400).json({ error: 'Faltan datos obligatorios (maniquiID, piezaID)' });
    }

    const connection = await db.getConnection();

    try {
        const [piezaInfo] = await connection.query(
            'SELECT tp.Nombre_Tipo, p.Lado, p.Stock_Disponible FROM Pieza p JOIN TipoPieza tp ON p.TipoID = tp.TipoID WHERE p.PiezaID = ?', 
            [piezaID]
        );

        if (piezaInfo.length === 0) {
            connection.release();
            return res.status(404).json({ error: 'La pieza seleccionada no existe en el catálogo.' });
        }

        const { Nombre_Tipo: tipo, Lado: lado, Stock_Disponible: stock } = piezaInfo[0];

        if (stock <= 0) {
            connection.release();
            return res.status(400).json({ error: 'No hay stock disponible de esta pieza en el inventario.' });
        }

        const [yaEnsambladas] = await connection.query(
            `SELECT tp.Nombre_Tipo, p.Lado 
             FROM Ensamblaje e 
             JOIN Pieza p ON e.PiezaID = p.PiezaID 
             JOIN TipoPieza tp ON p.TipoID = tp.TipoID 
             WHERE e.ManiquiID = ?`, 
            [maniquiID]
        );

        if (tipo === 'Cabeza' || tipo === 'Torso') {
            const yaTieneEseTipo = yaEnsambladas.some(p => p.Nombre_Tipo === tipo);
            if (yaTieneEseTipo) {
                connection.release();
                return res.status(400).json({ error: `El maniquí ya tiene un/a ${tipo}. No se permite acoplar más de uno.` });
            }
        }

        if (tipo === 'Brazo' || tipo === 'Pierna') {
            // Contamos cuántas extremidades de este tipo tiene
            const cantidadExtremidades = yaEnsambladas.filter(p => p.Nombre_Tipo === tipo).length;
            if (cantidadExtremidades >= 2) {
                connection.release();
                return res.status(400).json({ error: `El maniquí ya tiene el par de ${tipo}s completo.` });
            }

            // Validamos que no repita el mismo lado 
            const yaTieneEseLado = yaEnsambladas.some(p => p.Nombre_Tipo === tipo && p.Lado === lado);
            if (yaTieneEseLado) {
                connection.release();
                return res.status(400).json({ error: `Componente rechazado: El maniquí ya cuenta con un/a ${tipo} del lado ${lado}.` });
            }
        }

        //  Abrimos la transacción segura
        await connection.beginTransaction();

        await connection.query(
            'INSERT INTO Ensamblaje (ManiquiID, PiezaID, Cantidad_Usada) VALUES (?, ?, 1)', 
            [maniquiID, piezaID]
        );

        await connection.query(
            'UPDATE Pieza SET Stock_Disponible = Stock_Disponible - 1 WHERE PiezaID = ?', 
            [piezaID]
        );

        // Esta completo?
        const [piezasActuales] = await connection.query(
            `SELECT tp.Nombre_Tipo, COUNT(e.PiezaID) as cantidad
             FROM Ensamblaje e
             JOIN Pieza p ON e.PiezaID = p.PiezaID
             JOIN TipoPieza tp ON p.TipoID = tp.TipoID
             WHERE e.ManiquiID = ?
             GROUP BY tp.Nombre_Tipo`,
            [maniquiID]
        );

        // Mapeamos lo que tiene puesto actualmente en la línea de montaje
        let conteo = { Cabeza: 0, Torso: 0, Brazo: 0, Pierna: 0 };
        piezasActuales.forEach(row => {
            if (conteo[row.Nombre_Tipo] !== undefined) {
                conteo[row.Nombre_Tipo] = row.cantidad;
            }
        });

        let pasoATerminado = false;
        if (conteo.Cabeza === 1 && conteo.Torso === 1 && conteo.Brazo === 2 && conteo.Pierna === 2) {
            await connection.query(
                "UPDATE Maniqui SET Estado_De_Produccion = 'Terminado' WHERE ManiquiID = ?",
                [maniquiID]
            );
            pasoATerminado = true;
        }

        await connection.commit();

        if (pasoATerminado) {
            return res.json({ 
                mensaje: `¡Excelente! El Maniquí #${maniquiID} completó todas sus piezas necesarias y pasó automáticamente a estado 'Terminado'.` 
            });
        }

        return res.json({ mensaje: `¡${tipo} (${lado || 'Centro'}) ensamblado con éxito en el Maniquí #${maniquiID}!` });

    } catch (error) {
        await connection.rollback();
        console.error("Error crítico en la transacción de ensamblaje:", error);
        res.status(500).json({ error: 'Error interno del servidor al procesar el ensamblaje mecánico.' });
    } finally {
        connection.release();
    }
};

export const getEnsamblajes = async (req, res) => {
    try {
        const query = `
            SELECT 
                e.EnsamblajeID AS id,
                e.ManiquiID,
                e.PiezaID,
                e.Cantidad_Usada
            FROM Ensamblaje e
        `;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (error) {
        console.error("Error al obtener ensamblajes:", error);
        res.status(500).json({ error: 'Error al obtener el historial de ensamblajes.' });
    }
};
