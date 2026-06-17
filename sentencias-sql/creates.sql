CREATE DATABASE IF NOT EXISTS fabrica_maniqui;
USE fabrica_maniqui;

CREATE TABLE TipoPieza (
    TipoID INT AUTO_INCREMENT PRIMARY KEY,
    Nombre_Tipo VARCHAR(100) NOT NULL,
    Unidades_Por_Maniqui INT NOT NULL
);

CREATE TABLE Maniqui (
    ManiquiID INT NOT NULL AUTO_INCREMENT,
    Estado_De_Produccion VARCHAR(50) NOT NULL,
    PRIMARY KEY (ManiquiID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE Pieza (
    PiezaID INT AUTO_INCREMENT PRIMARY KEY,
    TipoID INT NOT NULL,
    Stock_Disponible INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_pieza_tipo
        FOREIGN KEY (TipoID) REFERENCES TipoPieza(TipoID)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE Inventario (
    InventarioID INT AUTO_INCREMENT PRIMARY KEY,
    PiezaID INT NOT NULL,
    Cantidad_Actual INT NOT NULL DEFAULT 0,
    Ubicacion VARCHAR(100),
    CONSTRAINT fk_inventario_pieza
        FOREIGN KEY (PiezaID) REFERENCES Pieza(PiezaID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

CREATE TABLE Ensamblaje (
    EnsamblajeID INT NOT NULL AUTO_INCREMENT,
    PiezaID INT NOT NULL,
    ManiquiID INT NOT NULL,
    Cantidad_Usada INT NOT NULL,
    PRIMARY KEY (EnsamblajeID),
    INDEX idx_ensamblaje_pieza (PiezaID),
    INDEX idx_ensamblaje_maniqui (ManiquiID),
    CONSTRAINT fk_ensamblaje_pieza
        FOREIGN KEY (PiezaID) REFERENCES Pieza (PiezaID)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT fk_ensamblaje_maniqui
        FOREIGN KEY (ManiquiID) REFERENCES Maniqui (ManiquiID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;