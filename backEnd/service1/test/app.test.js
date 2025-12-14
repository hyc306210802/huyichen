const request = require('supertest');
const app = require('../index');

describe('service1 API', () => {
  test('POST /api/submit should echo received userName', async () => {
    const res = await request(app)
      .post('/api/submit')
      .send({ userName: '测试用户' })
      .set('Accept', 'application/json');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('receivedUserName', '测试用户');
  });
});
