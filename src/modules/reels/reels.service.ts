import type { FastifyInstance } from 'fastify';

const reelsService = (fastify: FastifyInstance) => {
  return {
    getAll: async () => {
      fastify.log.info('Fetching all reels for the grid');
      // Greift auf den Decorator zu, den wir im Test gemockt haben
      return (fastify as any).transactions.reels.getAll();
    },
  };
};

export { reelsService };
