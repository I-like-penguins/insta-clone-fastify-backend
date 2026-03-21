import Fastify, { FastifyInstance } from 'fastify';

export async function highlightsRoutes(app: FastifyInstance) {
  app.get('/highlights', async (request, reply) => {
    const data = await (app as any).transactions.highlights.getAll();
    return reply.send(data);
  });

  app.get('/highlights/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const data = await (app as any).transactions.highlights.getById(id);
    if (!data) return reply.status(404).send({error: 'Highlight not found'});
    return reply.send(data);
  })
}