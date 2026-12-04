
import { describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';

import Order from '../models/Order.js';
import { updateOrderStatus } from '../controllers/orderController.js';

describe('Order Status Update', () => {

  const createResponse = () => {
    const res = {
      statusCode: 200,
      body: null,

      status(code) {
        this.statusCode = code;
        return this;
      },

      json(data) {
        this.body = data;
        return this;
      }
    };

    return res;
  };

  it('should update order status successfully', async (t) => {
    const fakeOrder = {
      _id: 'order123',
      status: 'Order Placed',
      save: async function () {
        return this;
      }
    };

    t.mock.method(Order, 'findById', async () => fakeOrder);

    const req = {
      body: {
        orderId: 'order123',
        status: 'Processing'
      }
    };

    const res = createResponse();

    await updateOrderStatus(req, res);

    assert.equal(res.body.success, true);
    assert.equal(fakeOrder.status, 'Processing');
    assert.equal(res.body.order.status, 'Processing');
  });

  it('should reject an invalid status', async (t) => {
    t.mock.method(Order, 'findById', async () => {
      throw new Error('Database should not be called');
    });

    const req = {
      body: {
        orderId: 'order123',
        status: 'Cancelled'
      }
    };

    const res = createResponse();

    await updateOrderStatus(req, res);

    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
    assert.equal(res.body.message, 'Invalid order ID or status');
  });

  it('should return 404 when order does not exist', async (t) => {
    t.mock.method(Order, 'findById', async () => null);

    const req = {
      body: {
        orderId: 'unknown123',
        status: 'Processing'
      }
    };

    const res = createResponse();

    await updateOrderStatus(req, res);

    assert.equal(res.statusCode, 404);
    assert.equal(res.body.success, false);
    assert.equal(res.body.message, 'Order not found');
  });

});