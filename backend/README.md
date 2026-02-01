# Laundry Service Backend API

A Node.js Express MongoDB backend for the Laundry Service booking application.

## Features

- ✅ RESTful API for managing bookings
- ✅ Service management endpoints
- ✅ MongoDB database integration
- ✅ CORS enabled for frontend integration
- ✅ Environment configuration
- ✅ Error handling and validation

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file with the following variables:

```
MONGODB_URI=mongodb://localhost:27017/laundry-app
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5174
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
```

3. Start the server:

```bash
npm start        # Production
npm run dev      # Development (with nodemon)
```

The server will start on `http://localhost:5000`

## API Endpoints

### Bookings

#### Get all bookings

```
GET /api/bookings
```

#### Get single booking

```
GET /api/bookings/:id
```

#### Create new booking

```
POST /api/bookings
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 98765 43210",
  "address": "123 Main St, City",
  "service": "laundry",
  "pickupDate": "2024-12-01",
  "pickupTime": "morning"
}
```

#### Update booking

```
PUT /api/bookings/:id
Content-Type: application/json

{
  "status": "confirmed",
  "totalAmount": 399
}
```

#### Delete booking

```
DELETE /api/bookings/:id
```

#### Get bookings by status

```
GET /api/bookings/status/:status
```

Status values: `pending`, `confirmed`, `picked-up`, `processing`, `delivered`, `cancelled`

#### Get bookings by service

```
GET /api/bookings/service/:service
```

Service values: `laundry`, `dry-cleaning`, `express`, `carpet`, `shoes`, `sofa`

### Services

#### Get all active services

```
GET /api/services
```

#### Get single service

```
GET /api/services/:id
```

#### Create service (Admin)

```
POST /api/services
Content-Type: application/json

{
  "name": "Premium Wash & Fold",
  "description": "Professional wash and fold service",
  "basePrice": 399,
  "features": ["Eco-friendly detergents", "Perfect fold"],
  "processingTime": 48,
  "isActive": true
}
```

#### Update service

```
PUT /api/services/:id
```

#### Delete service

```
DELETE /api/services/:id
```

## Database Schema

### Booking Model

```javascript
{
  name: String (required),
  email: String (required, valid email),
  phone: String (required),
  address: String (required),
  service: String (enum: laundry, dry-cleaning, express, carpet, shoes, sofa),
  pickupDate: Date (required),
  pickupTime: String (enum: morning, afternoon, evening),
  status: String (default: pending),
  totalAmount: Number (default: 0),
  notes: String,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Service Model

```javascript
{
  name: String (required, enum),
  description: String,
  basePrice: Number (required),
  icon: String,
  features: [String],
  processingTime: Number,
  isActive: Boolean (default: true),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## Project Structure

```
backend/
├── models/
│   ├── Booking.js       # Booking schema
│   └── Service.js       # Service schema
├── routes/
│   ├── bookings.js      # Booking routes
│   └── services.js      # Service routes
├── server.js            # Main server file
├── .env                 # Environment variables
├── .gitignore          # Git ignore file
├── package.json        # Dependencies
└── README.md           # Documentation
```

## Development

### Running in Development Mode

```bash
npm run dev
```

This will start the server with nodemon, which automatically restarts on file changes.

### Testing with cURL

Create a booking:

```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Doe",
    "email":"john@example.com",
    "phone":"+91 98765 43210",
    "address":"123 Main St",
    "service":"laundry",
    "pickupDate":"2024-12-01",
    "pickupTime":"morning"
  }'
```

Get all bookings:

```bash
curl http://localhost:5000/api/bookings
```

## Environment Variables

| Variable      | Description               | Example                               |
| ------------- | ------------------------- | ------------------------------------- |
| MONGODB_URI   | MongoDB connection string | mongodb://localhost:27017/laundry-app |
| PORT          | Server port               | 5000                                  |
| NODE_ENV      | Environment               | development                           |
| CORS_ORIGIN   | Frontend URL              | http://localhost:5174                 |
| SMTP_USER     | Email address             | your-email@gmail.com                  |
| SMTP_PASSWORD | Email password            | your-app-password                     |
| SMTP_HOST     | SMTP server               | smtp.gmail.com                        |
| SMTP_PORT     | SMTP port                 | 587                                   |

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

## CORS

The API is configured to accept requests from the frontend URL specified in `CORS_ORIGIN` environment variable.

## Future Enhancements

- [ ] Email notifications for bookings
- [ ] SMS notifications via Twilio
- [ ] Payment gateway integration
- [ ] Admin authentication
- [ ] Booking analytics dashboard
- [ ] Automated status updates
- [ ] Customer support tickets

## License

ISC

## Support

For issues and questions, please contact the development team.
