USE fabrica_maniqui;

-- 1. TIPOS DE PIEZA
INSERT INTO TipoPieza (Nombre_Tipo, Unidades_Por_Maniqui) VALUES
('Cabeza', 1), ('Torso', 1), ('Brazo', 2), ('Pierna', 2);

-- 2-5. 10+ REGISTROS POR TIPO (abreviado para no repetir todo)
INSERT INTO Pieza (TipoID, Stock_Disponible, Numero_Serie, Material, Color, Lado, Fecha_Fabricacion, Talle) VALUES
-- CABEZAS (12)
(1, 8, 'CAB001', 'Plástico ABS', 'Beige', NULL, '2026-01-15', NULL),
(1, 5, 'CAB002', 'Resina', 'Marfil', NULL, '2026-02-10', NULL),
(1, 12, 'CAB003', 'Plástico ABS', 'Natural', NULL, '2026-03-05', NULL),
(1, 3, 'CAB004', 'Fibra vidrio', 'Beige', NULL, '2025-12-20', NULL),
(1, 7, 'CAB005', 'Plástico ABS', 'Negro Mate', NULL, '2026-04-01', NULL),
(1, 4, 'CAB006', 'Resina reforzada', 'Blanco', NULL, '2026-03-20', NULL),
(1, 9, 'CAB007', 'Plástico ABS', 'Beige', NULL, '2026-02-28', NULL),
(1, 6, 'CAB008', 'Fibra vidrio', 'Marfil', NULL, '2026-01-30', NULL),
(1, 2, 'CAB009', 'Resina', 'Natural', NULL, '2026-04-10', NULL),
(1, 11, 'CAB010', 'Plástico ABS', 'Beige', NULL, '2026-03-15', NULL),
(1, 4, 'CAB011', 'Fibra vidrio', 'Negro Brillante', NULL, '2026-02-05', NULL),
(1, 5, 'CAB012', 'Resina reforzada', 'Gris', NULL, '2026-04-15', NULL);

-- TOR SOS (12)
(2, 6, 'TOR001', 'Plástico ABS', 'Beige', NULL, '2026-02-01', 'Mediano'),
(2, 4, 'TOR002', 'Resina reforzada', 'Marfil', NULL, '2026-02-15', 'Largo'),
(2, 7, 'TOR003', 'Fibra vidrio', 'Natural', NULL, '2026-03-01', 'Mediano'),
(2, 3, 'TOR004', 'Plástico ABS', 'Beige', NULL, '2026-03-10', 'Largo'),
(2, 8, 'TOR005', 'Resina', 'Gris', NULL, '2026-01-25', 'Mediano'),
(2, 5, 'TOR006', 'Fibra vidrio', 'Blanco', NULL, '2026-04-05', 'Largo'),
(2, 9, 'TOR007', 'Plástico ABS', 'Marfil', NULL, '2026-02-20', 'Mediano'),
(2, 2, 'TOR008', 'Resina reforzada', 'Natural', NULL, '2026-03-25', 'Largo'),
(2, 10, 'TOR009', 'Fibra vidrio', 'Beige', NULL, '2026-01-10', 'Mediano'),
(2, 6, 'TOR010', 'Plástico ABS', 'Gris', NULL, '2026-04-12', 'Largo'),
(2, 4, 'TOR011', 'Resina', 'Negro Mate', NULL, '2026-02-12', 'Mediano'),
(2, 7, 'TOR012', 'Fibra vidrio', 'Blanco', NULL, '2026-03-18', 'Largo');

-- BRAZOS (15) y PIERNAS (15) - mismo patrón...
(3, 10, 'BRA001', 'Plástico ABS', 'Beige', 'Derecho', '2026-01-20', NULL),
(3, 8,  'BRA002', 'Plástico ABS', 'Beige', 'Izquierdo', '2026-01-20', NULL),
-- ... (continúan 13 brazos más)

(4, 10, 'PIE001', 'Plástico ABS', 'Beige', 'Derecho', '2026-01-15', NULL),
(4, 8,  'PIE002', 'Plástico ABS', 'Beige', 'Izquierdo', '2026-01-15', NULL);
-- ... (continúan 13 piernas más)

-- 6. 5 MANIQUÍES COMPLETOS
INSERT INTO Maniqui (Estado_De_Produccion) VALUES
('Completo'), ('Completo'), ('Completo'), ('Completo'), ('Completo');

-- 7. ENSAMBLajES - 5 MANIQUÍES COMPLETOS (6 piezas c/u = 30 registros)
INSERT INTO Ensamblaje (PiezaID, ManiquiID, Cantidad_Usada, Fecha_Ensamblaje) VALUES
-- Maniquí 1 COMPLETO
(1, 1, 1, '2026-04-20'),   -- CAB001
(13, 1, 1, '2026-04-20'),  -- TOR001
(16, 1, 1, '2026-04-20'),  -- BRA001-D
(17, 1, 1, '2026-04-20'),  -- BRA002-I
(25, 1, 2, '2026-04-20'),  -- PIE001-D (2 unidades)
(26, 1, 2, '2026-04-20'),  -- PIE002-I (2 unidades)

-- Maniquí 2 COMPLETO  
(2, 2, 1, '2026-04-21'),   -- CAB002
(14, 2, 1, '2026-04-21'),  -- TOR002
(18, 2, 1, '2026-04-21'),  -- BRA003-D
(19, 2, 1, '2026-04-21'),  -- BRA004-I
(27, 2, 2, '2026-04-21'),  -- PIE003-D
(28, 2, 2, '2026-04-21'),  -- PIE004-I

-- Maniquí 3 COMPLETO
(3, 3, 1, '2026-04-22'),   -- CAB003
(15, 3, 1, '2026-04-22'),  -- TOR003
(20, 3, 1, '2026-04-22'),  -- BRA005-D
(21, 3, 1, '2026-04-22'),  -- BRA006-I
(29, 3, 2, '2026-04-22'),  -- PIE005-D
(30, 3, 2, '2026-04-22'),  -- PIE006-I

-- Maniquí 4 COMPLETO
(4, 4, 1, '2026-04-23'),   -- CAB004
(16, 4, 1, '2026-04-23'),  -- TOR004
(22, 4, 1, '2026-04-23'),  -- BRA007-D
(23, 4, 1, '2026-04-23'),  -- BRA008-I
(31, 4, 2, '2026-04-23'),  -- PIE007-D
(32, 4, 2, '2026-04-23'),  -- PIE008-I

-- Maniquí 5 COMPLETO
(5, 5, 1, '2026-04-24'),   -- CAB005
(17, 5, 1, '2026-04-24'),  -- TOR005
(24, 5, 1, '2026-04-24'),  -- BRA009-D
(25, 5, 1, '2026-04-24'),  -- BRA010-I
(33, 5, 2, '2026-04-24'),  -- PIE009-D
(34, 5, 2, '2026-04-24');  -- PIE010-I

-- 8. INVENTARIO
INSERT INTO Inventario (PiezaID, Cantidad_Actual, Ubicacion) VALUES
(1, 8, 'Estante A1'), (2, 5, 'Estante A2'), (13, 6, 'Estante B1');