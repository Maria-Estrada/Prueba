import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
 
describe('Products (e2e smoke)', () => {
  let app: INestApplication;
  let createdId: number;
 
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
 
    app = moduleRef.createNestApplication();
    await app.init();
  });
 
  afterAll(async () => {
    await app.close();
  });
 
  it('POST /products (create)', async () => {
    const res = await request(app.getHttpServer())
      .post('/products')
      .send({ name: 'ProductoTest', sku: 'TEST-001', price: 10, stock: 1 })
      .expect(201);
 
    createdId = res.body.id;
    expect(res.body.name).toBe('ProductoTest');
  });
 
  it('GET /products/:id (read)', async () => {
    const res = await request(app.getHttpServer())
      .get(`/products/${createdId}`)
      .expect(200);
 
    expect(res.body.id).toBe(createdId);
  });
 
  it('DELETE /products/:id (delete)', async () => {
    await request(app.getHttpServer())
      .delete(`/products/${createdId}`)
      .expect(200);
  });
});