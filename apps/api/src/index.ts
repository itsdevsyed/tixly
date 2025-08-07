import Fastify from 'fastify';
import prismaPlugin from './plugins/prisma';


const server = Fastify();


server.register(prismaPlugin);


server.get('/', async (request, reply) => {
  return { message: 'Tixly API is running 🚀' };
});

const start = async () => {
  try {
    await server.listen({ port: 5000, host: '0.0.0.0' });
    console.log('🚀 Server is running at http://localhost:5000');
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
