# Tara Computers - Spring Boot Backend

This is the Spring Boot backend for the Tara Computers e-commerce website.

## Features

- **REST API** for product management
- **JWT Authentication** for admin access
- **Database Storage** using H2 (can be changed to MySQL/PostgreSQL)
- **Admin Panel** for managing products
- **Product Reviews** system

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Maven 3.6+

### Running the Application

1. **Start the Spring Boot backend:**
   ```bash
   mvn spring-boot:run
   ```
   Or using the Maven wrapper:
   ```bash
   ./mvnw spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

2. **Access the Admin Panel:**
   - Open `admin.html` in your browser
   - Default credentials:
     - Username: `admin`
     - Password: `admin123`

3. **API Endpoints:**

   **Public Endpoints:**
   - `GET /api/products` - Get all products
   - `GET /api/products/{id}` - Get product by ID
   - `GET /api/products/category/{category}` - Get products by category
   - `POST /api/products/{id}/reviews` - Add a review to a product

   **Admin Endpoints (Requires JWT Token):**
   - `GET /api/admin/products` - Get all products (admin)
   - `GET /api/admin/products/{id}` - Get product by ID (admin)
   - `POST /api/admin/products` - Create a new product
   - `PUT /api/admin/products/{id}` - Update a product
   - `DELETE /api/admin/products/{id}` - Delete a product

   **Auth Endpoints:**
   - `POST /api/auth/login` - Login and get JWT token

## Frontend Integration

The frontend (`products.html`, `script.js`) has been updated to fetch product data from the API instead of the static `products.js` file. The WhatsApp redirect logic remains unchanged.

### API Base URL
Update the `API_BASE_URL` constant in `script.js` and `admin.js` if your backend runs on a different port:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## Database

The application uses H2 in-memory database by default. On startup, it will:
1. Create the database schema
2. Create a default admin user (username: `admin`, password: `admin123`)
3. Populate the database with initial product data

To change to MySQL or PostgreSQL, update `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/taracomputers
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
```

## Security

- JWT tokens are used for admin authentication
- Admin endpoints are protected and require a valid JWT token
- Public product endpoints are accessible without authentication
- Default JWT secret is set in `application.properties` (change in production!)

## Project Structure

```
src/
├── main/
│   ├── java/com/taracomputers/
│   │   ├── controller/     # REST controllers
│   │   ├── service/        # Business logic
│   │   ├── repository/     # Data access layer
│   │   ├── entity/         # JPA entities
│   │   ├── dto/            # Data transfer objects
│   │   ├── security/       # Security configuration
│   │   ├── config/         # Configuration classes
│   │   └── util/           # Utility classes
│   └── resources/
│       └── application.properties
```

## Notes

- The WhatsApp redirect logic in the frontend remains unchanged
- The products.html UI remains exactly the same as before
- Product data is now stored in the database instead of static JavaScript

## Deployment

For deployment instructions, see:
- **💰 Cost Guide**: [COST_SUMMARY.md](COST_SUMMARY.md) - Start here! See hosting costs and options
- **🆓 Free Deployment**: [DEPLOY_TO_RENDER.md](DEPLOY_TO_RENDER.md) - Deploy FREE to Render.com
- **Quick Start**: [QUICK_DEPLOY.md](QUICK_DEPLOY.md) - Fast deployment guide
- **Detailed Guide**: [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) - Complete deployment options
- **Docker**: [DOCKER_DEPLOY.md](DOCKER_DEPLOY.md) - Docker deployment
- **Production Setup**: [PRODUCTION_SETUP.md](PRODUCTION_SETUP.md) - Production configuration

