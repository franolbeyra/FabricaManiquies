//consulta 1
SELECT 
    Numero_Serie,
    Material,
    Color
FROM Pieza 
WHERE TipoID = 4  
AND Lado = 'Derecho'
ORDER BY Numero_Serie;

//consulta 2
SELECT 
    Numero_Serie,
    Material,
    Color,
    Fecha_Fabricacion
FROM Pieza 
WHERE TipoID = 1  
AND Fecha_Fabricacion > '2026-01-01'
ORDER BY Fecha_Fabricacion;

//consulta 3
SELECT 
    Numero_Serie,
    Material,
    Color,
    Talle
FROM Pieza 
WHERE TipoID = 2 
AND Talle IN ('Mediano', 'Largo')
ORDER BY Material ASC, Numero_Serie;

//consulta 4
SELECT 
    Material,
    COUNT(*) as Total_Piezas,
    SUM(Stock_Disponible) as Stock_Total
FROM Pieza 
WHERE Material IS NOT NULL
GROUP BY Material
ORDER BY Total_Piezas DESC;

//consulta 5
SELECT 
    m.ManiquiID as Codigo_Maniqui,
    m.Estado_De_Produccion,
    e.Fecha_Ensamblaje,
    p.Numero_Serie as Serie_Cabeza
FROM Maniqui m
JOIN Ensamblaje e ON m.ManiquiID = e.ManiquiID
JOIN Pieza p ON e.PiezaID = p.PiezaID
WHERE m.Estado_De_Produccion = 'Completo' 
AND p.TipoID = 1  
ORDER BY e.Fecha_Ensamblaje DESC;

//consulta 6
SELECT 
    Numero_Serie,
    TipoID,
    Material,
    Color,
    Stock_Disponible
FROM Pieza 
WHERE Color = 'Negro Mate'  
   OR Color LIKE '%Negro%'  
ORDER BY TipoID, Numero_Serie;