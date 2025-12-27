FROM openjdk:17-jdk-slim

WORKDIR /app

# Copy the JAR file
COPY target/tara-computers-backend-1.0.0.jar app.jar

# Create logs directory
RUN mkdir -p /app/logs

# Expose port
EXPOSE 8080

# Run the application
ENTRYPOINT ["java", "-jar", "-Xms256m", "-Xmx512m", "app.jar"]

