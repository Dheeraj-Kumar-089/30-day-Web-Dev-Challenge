import { Server} from "socket.io";

let io; // used to represent the socket.io server instance

export function initSocket(httpServer) {
    io = new Server(httpServer, {   //io is initialized with new http socket server instance  
        cors: {
            origin: "http://localhost:5173", // allow requests from this origin 
            credentials: true, 
        },
        
    });

    console.log("Socket.io server is running");

    io.on("connection", (socket) => {   // when a new client connects to the server, this event is triggered
        console.log("A user connected", socket.id); 

    })
}


export function getIO(){  // if socket io not initialized then throw error ow return it
    if(!io){
    throw new Error("Socket.io is not initialized")
    }
    return io;

}

