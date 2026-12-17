import { orderResponse } from './order-response.js';

// Public partner API. Contract: docs/partner-api.md
export const routes = {
  'GET /v1/orders/:id': (request, orders) => orderResponse(orders.get(request.params.id)),
};
