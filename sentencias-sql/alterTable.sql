USE fabrica_maniqui;

ALTER TABLE Pieza 
ADD COLUMN Numero_Serie VARCHAR(20) AFTER Stock_Disponible,
ADD COLUMN Material VARCHAR(50) AFTER Numero_Serie,
ADD COLUMN Color VARCHAR(50) AFTER Material,
ADD COLUMN Lado ENUM('Derecho', 'Izquierdo') AFTER Color,
ADD COLUMN Fecha_Fabricacion DATE AFTER Lado,
ADD COLUMN Talle ENUM('Mediano', 'Largo', 'Corto', 'Pequeño') AFTER Fecha_Fabricacion;

ALTER TABLE Ensamblaje 
ADD COLUMN Fecha_Ensamblaje DATE AFTER Cantidad_Usada;

ALTER TABLE Ensamblaje 
ADD COLUMN Fecha_Ensamblaje DATE AFTER Cantidad_Usada;


ALTER TABLE Pieza MODIFY COLUMN Lado ENUM('Derecha', 'Izquierda', 'Centro') DEFAULT 'Centro';
ALTER TABLE Pieza MODIFY COLUMN Talle enum ('M', 'L', 'XL') DEFAULT 'M';