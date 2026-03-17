import { FastifyInstance } from 'fastify';

export async function taggedRoutes(app: FastifyInstance) {
  app.get('/tagged/grid', async (request, reply) => {
    const taggedPosts = await app.transactions.tagged.getGrid();
    return reply.send(taggedPosts);
  });
}
