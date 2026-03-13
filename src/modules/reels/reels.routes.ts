import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { reelsService } from './reels.service';

const reelsRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  const service = reelsService(fastify);

  // Entspricht dem Test: GET /reels/grid
  fastify.get('/reels/grid', async (request, reply) => {
    const reels = await service.getAll();

    // Gibt die Liste mit Status 200 zurück
    return reply.code(200).send(reels);
  });
};

export { reelsRoutes };
