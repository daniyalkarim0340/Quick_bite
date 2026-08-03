# WebSockets — Real-Time Communication

This project uses **Socket.IO** for live order updates between the backend, admin panel, and customer-facing pages.

---

## What Was Implemented

### Backend (`backend/socket/`)

| File | Purpose |
|------|---------|
| `index.js` | Socket.IO server setup, connection rooms |
| `notify.js` | `notifyOrder(action, order)` — broadcasts order events |

**Rooms:**
- `admin` — all admin dashboards
- `track:{TRACKING_ID}` — customer order tracking
- `order:{ORDER_ID}` — payment confirmation during checkout

**Events emitted:**
- `order:event` — `{ action, order }` where action is `created`, `updated`, `deleted`, or `paid`
- `notification` — `{ id, title, body }` for admin bell (new orders & payments)

**Emit triggers** (in controllers):
- `orderController.js` — create, update, status change, mark paid, delete
- `payment.contollar.js` — Stripe webhook `payment_intent.succeeded`

### Frontend (`frontend/src/socket/`)

| File | Purpose |
|------|---------|
| `socket/index.js` | Singleton Socket.IO client + `joinAdmin`, `joinTrack`, `joinOrder` |
| `hooks/useSocket.js` | `useSocket(event, handler)` React hook |
| `context/AdminSocketContext.jsx` | Admin notification state for Topbar |

### Pages Wired Up (Highest Priority)

| Page | Change |
|------|--------|
| **Admin Orders** | Removed 15s polling → live refresh on `order:event` |
| **Admin Dashboard** | Live recent orders list + order count on new orders |
| **Admin Topbar** | Working notification bell with unread count |
| **Track Order** | Live status/payment updates while viewing an order |
| **Payment Success** | Live progress steps + tracking ID link |
| **Payment Form** | Listens for webhook `paid` event when payment is processing |

---

## How to Run

1. Install dependencies (if not already):
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. Start backend (Socket.IO runs on the same port as Express):
   ```bash
   cd backend && npm run dev
   ```

3. Start frontend:
   ```bash
   cd frontend && npm run dev
   ```

4. Open two browser tabs:
   - Admin: `http://localhost:5173/admin/dashboard/orders`
   - Customer: place an order or track one

   New orders should appear instantly in admin without refreshing.

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_SOCKET_URL` | derived from API URL | Frontend Socket.IO server URL |
| `VITE_API_BASE_URL` | `http://localhost:5000/api` | Used to derive socket URL in production |

**Local:** Socket connects to `http://localhost:5000`  
**Production:** Set `VITE_SOCKET_URL` to your backend origin (e.g. `https://your-api.onrender.com`)

---

## Architecture

```
Customer places order
        │
        ▼
orderController.createOrder()
        │
        ▼
notifyOrder("created", order)
        │
        ├──► admin room        → Orders page refreshes
        ├──► admin room        → Dashboard updates
        ├──► admin room        → Topbar notification
        ├──► track:ORD-xxx     → Track Order page updates
        └──► order:{id}        → Payment form listens
```

---

## Event Reference

### `order:event`
```js
{
  action: "created" | "updated" | "deleted" | "paid",
  order: {
    _id, trackingId, status, isPaid,
    totalAmount, paymentMethod, user, items, createdAt
  }
}
```

### `notification` (admin only)
```js
{ id: string, title: string, body: string }
```

### Client → Server
```js
socket.emit("join:admin")
socket.emit("join:track", trackingId)
socket.emit("join:order", orderId)
```

---

## Not Yet Implemented (Future)

These were identified as medium/lower priority and can be added using the same pattern:

- Menu stock / availability live updates
- Cart invalidation when items go out of stock
- Partner & rider application notifications
- Multi-admin product/review/offer sync
- Restaurant open/closed status banner
- Dedicated Kitchen Display System (KDS) page

To add a new real-time feature: emit from the relevant controller via `notifyOrder()` or extend `notify.js` with a new helper, then subscribe in the frontend with `useSocket()`.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Admin not updating live | Ensure you're on an admin page (joins `admin` room automatically) |
| Track page not updating | Confirm tracking ID matches exactly (case-insensitive on server) |
| Socket won't connect in production | Set `VITE_SOCKET_URL` to your backend URL |
| CORS errors | Add your frontend origin to `ORIGINS` in `backend/socket/index.js` |

---

## Dependencies Added

- `socket.io` (backend)
- `socket.io-client` (frontend)
