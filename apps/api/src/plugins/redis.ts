import fastifyPlugin  from "fastify-plugin";
import Redis from 'ioredis'

declare module 'fastify'{
    interface FastifyInstance{
        redis:Redis;
    }
}
export default fastifyPlugin(async(fastify)=>{
    const redis = new Redis({host:'localhost',port:6379});
    fastify.decorate('redis',redis);
})
