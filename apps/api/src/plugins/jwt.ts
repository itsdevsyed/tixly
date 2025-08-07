import fastifyPlugin from "fastify-plugin"

 import fastifyJwt from "@fastify/jwt"

 export default fastifyPlugin(async (fastify) => {
    fastify.register(fastifyJwt, {
        secret:process.env.JWT_SECRET || 'super-secret',
        sign:{expiresIn:'7d'}
    });
    fastify.decorate("authenticate", async function (request: { jwtVerify: () => any; }, reply: { send: (arg0: unknown) => void; }) {
        try {
            await request.jwtVerify();
        } catch (err) {
            reply.send(err);
        }
    });


 })
