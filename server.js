const gameRoutes = require('./routes/gameRoutes.routes');
const connectDB = require('./database');
const Hapi = require('@hapi/hapi');

const server = Hapi.server({
    port: process.env.PORT || 3000,
    host: '0.0.0.0',
     routes: {
        cors: {
            origin: [
                'http://localhost:5173',
                'https://spelsamling.netlify.app/'
            ]
        }
     }
});

// Startar Hapi-server
const init = async() => {
    await connectDB();
    // enkell test-route för att kontrollera att servern fungerar
    server.route({
        method: 'GET',
        path: '/',
        handler: () => {
            return { message: 'Game Collection API fungerar'} ;
        }
    });

    server.route(gameRoutes);
    
    await server.start();
    console.log('Serverkörs på:', server.info.uri);
};
init();