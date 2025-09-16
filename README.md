# NestJS Microservices Chat Example

This project demonstrates a **NestJS microservices architecture** using **RabbitMQ** for communication between services. It includes:

- **API Gateway** → Handles HTTP requests  
- **Chat Service** → Sends messages to RabbitMQ  
- **Notification Service** → Listens to messages and logs notifications  

---

## Prerequisites

- [Node.js](https://nodejs.org/en/) v18+  
- [npm](https://www.npmjs.com/)  
- [Docker Desktop](https://www.docker.com/products/docker-desktop) (for RabbitMQ)  

---

## 1️⃣ Start RabbitMQ

You can run RabbitMQ **in Docker**:

```bash
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 \
  -e RABBITMQ_DEFAULT_USER=guest \
  -e RABBITMQ_DEFAULT_PASS=guest \
  rabbitmq:3-management
