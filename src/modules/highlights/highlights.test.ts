import Fastify from "fastify";
import { highlightsRoutes } from "./highlights.routes"

describe("Highlights Module", () => {
  const mockHighlights = [
    {id: 'uuid-1', title: 'Vacation', cover_image_url: 'http://ex.com'},
    {id: 'uuid-2', title: 'Food', cover_image_url: 'http://ex.com'}
  ];

  it('GET /highlights should return all highlights.', async () => {
    const app = Fastify();
    app.decorate('transactions', {
      highlights: {
        getAll: jest.fn().mockReturnValue(mockHighlights),
      }
    } as any);

    app.register(highlightsRoutes);
    const response = await app.inject({method: 'GET', url: '/highlights'});

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual(mockHighlights);
  });
  it('GET /highlights/:id should return a single highlight.', async () => {
    const app = Fastify();
    app.decorate('transactions', {
      highlights: {
        getById: jest.fn().mockReturnValue(mockHighlights[0]),
      }
    } as any);
    app.register(highlightsRoutes);
    const response = await app.inject({method: 'GET', url: '/highlights/uuid-1'});

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual(mockHighlights[0]);
  })
})