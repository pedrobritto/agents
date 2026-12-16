export function orderResponse(order) {
  return { id: order.id, total: order.subtotalCents + order.shippingCents };
}
