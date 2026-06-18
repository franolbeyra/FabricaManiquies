import mysql from'mysql2/promise';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',       
    password: '',       
    database: 'fabrica_maniqui',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});


console.log('¡Pool de conexiones a MySQL preparado!');

export default pool;