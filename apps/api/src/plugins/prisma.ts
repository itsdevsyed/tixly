import fastifyPlugin from "fastify-plugin";
import {prisma} from '@tixly/prisma';
import  { FastifyPluginAsync } from "fastify";

declare module 'fastify'{
    interface FastifyInstance {
        prisma: typeof prisma ;
    }
}


const prismaPlugin:FastifyPluginAsync = async(fastify)=>{
    fastify.decorate('prisma',prisma);

    fastify.addHook('onClose',async(app)=>{
        await app.prisma.$disconnect();

    });
};

export default fastifyPlugin(prismaPlugin)
