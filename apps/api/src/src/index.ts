import Fastify from 'fastify';

const app = Fastify();

app.get('/', async () => {
  return { status: 'API running 🏃‍♂️' };
});

const start = async () => {
  try {
    await app.listen({ port: 3001 });
    console.log('🚀 API ready on http://localhost:3001');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
