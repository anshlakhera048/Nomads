# Backend - Spring Boot Application

This directory contains the backend code for the Nomad travel booking platform.

## Tech Stack

- Java 17
- Spring Boot 3.5
- Spring Data JPA
- Spring Security with JWT
- PostgreSQL
- Maven
- Razorpay SDK
- Mapbox API

## Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/tripfactory/nomad/
│   │   │   ├── controller/     # REST controllers
│   │   │   ├── service/        # Business logic
│   │   │   ├── repository/     # Database access
│   │   │   ├── model/          # Entity models
│   │   │   ├── dto/            # Data transfer objects
│   │   │   ├── config/         # Configuration classes
│   │   │   └── security/       # Security & JWT
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── pom.xml
├── mvnw                        # Maven wrapper (Unix)
├── mvnw.cmd                    # Maven wrapper (Windows)
├── logs/                       # Application logs
└── profile-photos/             # User profile photos
```

## Running Locally

### Prerequisites

- Java 17 or higher
- PostgreSQL 12+
- Maven 3.8+ (or use included Maven wrapper)

### Configuration

1. Create PostgreSQL database:
```bash
createdb nomad
```

2. Configure `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/nomad
spring.datasource.username=postgres
spring.datasource.password=your_password

nomad.jwt.secret=your_secret_key_min_32_chars
razorpay.key-id=your_razorpay_key
razorpay.key-secret=your_razorpay_secret
mapbox.access-token=your_mapbox_token
```

### Build and Run

```bash
# Using Maven wrapper (recommended)
./mvnw clean install
./mvnw spring-boot:run

# Or using system Maven
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`.

### Running Tests

```bash
./mvnw test
```

### Building for Production

```bash
./mvnw clean package -DskipTests
java -jar target/nomad-0.0.1-SNAPSHOT.jar
```

## API Endpoints

See [../docs/ENDPOINTS.md](../docs/ENDPOINTS.md) for complete API documentation.

Key endpoints:
- `/api/auth/*` - Authentication
- `/api/packages/*` - Travel packages
- `/api/bookings/*` - Booking management
- `/api/users/*` - User management
- `/api/admin/*` - Admin operations

## Environment Variables

You can override properties using environment variables:

```bash
export SPRING_DATASOURCE_PASSWORD=your_password
export NOMAD_JWT_SECRET=your_secret
export RAZORPAY_KEY_ID=your_key
export RAZORPAY_KEY_SECRET=your_secret
./mvnw spring-boot:run
```

## Actuator Endpoints

Health monitoring available at:
- Health: `http://localhost:8081/actuator/health`
- Metrics: `http://localhost:8081/actuator/metrics`
- Info: `http://localhost:8081/actuator/info`

## Troubleshooting

### Port Already in Use
```bash
# Change port in application.properties or use:
./mvnw spring-boot:run -Dserver.port=8082
```

### Database Connection Issues
- Verify PostgreSQL is running
- Check credentials in application.properties
- Ensure database 'nomad' exists

### Build Failures
```bash
# Clean build
./mvnw clean
./mvnw clean install -U
```
