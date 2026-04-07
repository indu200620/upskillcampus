import { Server } from 'socket.io';

export function setupSocketHandlers(io: Server) {
  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);
    
    // Join restaurant room (for restaurant dashboard)
    socket.on('join_restaurant', (restaurantId: string) => {
      socket.join(`restaurant_${restaurantId}`);
      console.log(`Socket ${socket.id} joined restaurant_${restaurantId}`);
    });

    // Join customer room (for order tracking)
    socket.on('join_customer', (customerId: string) => {
      socket.join(`customer_${customerId}`);
      console.log(`Socket ${socket.id} joined customer_${customerId}`);
    });

    // Join rider room
    socket.on('join_rider', (riderId: string) => {
      socket.join(`rider_${riderId}`);
      console.log(`Socket ${socket.id} joined rider_${riderId}`);
    });

    // Rider location broadcast
    socket.on('rider_location', (data: { orderId: string; lat: number; lng: number }) => {
      // Broadcast to both customer and restaurant
      io.emit(`rider_location_${data.orderId}`, { lat: data.lat, lng: data.lng });
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
}
