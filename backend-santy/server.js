import { createServer } from "http";
import readUsers from './readhelper.js';

const users = [{id:1, nombre:"Santy", email: "santy@icloud.com"},
               {id:2, nombre:"Ana", email: "ana@gmail.com"},
               {id:3, nombre:"Luis", email: "luis@outlook.com"}, 
]



const server = createServer((req, res) => {
    
const { method, url } = req;
    
    if (method === "GET" && url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Prueba del servidor, agrega /users para ver el JSON con la lista de usuarios");
        return;
    }

    if (method === "GET" && url === "/users") {
       res.writeHead(200, { "Content-Type": "application/json" });
       res.end(JSON.stringify(users, null, 2));
       return;
    } else if (method === "GET" && url.startsWith('/users/')) {
        const id = parseInt(url.split('/')[2]);
        
        readUsers(users => {
            const user = users.find(u => u.id === id);
            if (!user) {
                res.writeHead(404, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ mesagge: "Usuario no encontrado" }));
            } else {
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(user, null, 2));
            }
        });
        return;
    };

    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 - Ruta no encontrada");
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

//FS 


// if (!existsSync(filePath)) {
//   writeFile(filePath, '[]', err => {
//     if (err) console.error('Error al crear users.json:', err);
//   });
// }

// function readUsers(callback) {
//     readFile(filepath, 'utf8', (err, data) => {
//         if (err) {
//             console.error('Error al leer usuarios:', err);
//             callback([]);
//             return;
//         }
//     }
// }

// Asynchronous JavaScript

// function showMessages() {
//   setTimeout(() => {
//     console.log("Preparando...");
//     setTimeout(() => {
//       console.log("Cargando datos...");
//       setTimeout(() => {
//         console.log("Listo!");
//       }, 1000);
//     }, 1000);
//   }, 1000);
// }
// showMessages();

// Promesas    

// function getName(name) {
//     return new Promise((resolve, reject) => {
//         console.log("Analizando el nombre...");
    
//         setTimeout(() => {
//         if (name === "Santy") {
//             resolve(`Hola ${name}!`);
//         } else {
//             reject("No se encontró el nombre o no coincide con el esperado.");
//         }
// }, 1000);
// });
// }

// getName("Santy")
//     .then(msg => {
//         console.log(msg); 
//     })
//     .catch(error => {
//         console.error("Error:", error);
//     });

// getName("Ana")
//     .then(msg => {
//         console.log(msg);
//     })
//     .catch(error => {
//         console.error("Error:", error);
//     });

// Async/Await

function loadUsers() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("👤 Usuario conectado"), 1000);
    });
}

function loadNotifications() {
    return new Promise((resolve) => {
        setTimeout(() => 
            resolve(["🔔 Notificación 1", "🔔 Notificación 2"]), 2000);
    });
}

async function showData() {
    console.log("Cargando datos...");

    const users = await loadUsers();
    console.log(users);

    const notifications = await loadNotifications();
    console.log(notifications);

    console.log("✅ Dashboard listo!");
}

showData();