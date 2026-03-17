import Fastify from 'fastify';
import { taggedRoutes } from './tagged.routes';

describe('GET /tagged/grid', () => {
  it('should return a list of tagged posts with a 200 status code', async () => {
    const app = Fastify();

    // Mock-Daten für markierte Beiträge
    const mockTaggedPosts = [
      {
        id: 'uuid-1',
        img_url: 'http://example.com',
        caption: 'Look at this!',
        tagged_by_username: 'janedoe',
      },
      {
        id: 'uuid-2',
        img_url: 'http://example.com',
        caption: 'Nice day',
        tagged_by_username: 'johnsmith',
      },
    ];

    app.decorate('transactions', {
      tagged: { getGrid: jest.fn().mockReturnValue(mockTaggedPosts) },
      reels: { getAll: jest.fn() }, // Muss vorhanden sein, da im Interface gefordert
      posts: { getAll: jest.fn(), getById: jest.fn(), create: jest.fn() },
    } as any); // "as any" ist hier der schnellste Weg für Unit Tests

    // Registrierung der neuen Routes
    app.register(taggedRoutes);

    const response = await app.inject({
      method: 'GET',
      url: '/tagged/grid',
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual(mockTaggedPosts);
  });
});
