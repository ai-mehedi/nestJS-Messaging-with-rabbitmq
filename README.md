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
 ```

- **RabbitMQ server port:** 5672
- **RabbitMQ management UI:** [http://localhost:15672](http://localhost:15672)
- **Default credentials:** `guest / guest`
- Optionally, you can also run RabbitMQ locally without Docker

  ## 2️⃣ Open 3 Terminals

Run each microservice in its own terminal:

- **Terminal 1 – Chat Service**

```bash
npm run start:chat-service
```

- **Terminal 2 – Notification Service**

```bash
npm run start:notification-service
```
- **Terminal 3 – API Gateway**

```bash
npm run start:api-gateway

```

## 3️⃣ Send a Test Message

Use Postman or any HTTP client to send a POST request:
POST http://localhost:3000/chat/send
Content-Type: application/json

```bash

**Request body:**

```json
{
    "from": "Alice",
    "to": "Bob",
    "text": "Hello Bob!"
}

```
4️⃣ Verify Notifications Open Notification Service terminal. You should see: 🔔 New message for Bob: "Hello Bob!" (from Alice)

You can also check RabbitMQ Management UI: http://localhost:15672 → Queues → chat_queue
5️⃣ Project Structure
```bash
apps/
├─ api-gateway/ # Handles HTTP requests
├─ chat-service/ # Sends messages to RabbitMQ
├─ notification-service/ # Receives messages and logs notifications libs/
├─ shared/ # Shared DTOs and config nest-cli.json
 # NestJS monorepo configuration package.json # Project scripts
```

6️⃣ npm Scripts Add these to your root package.json for convenience:
```bash
"scripts": {
"start:api-gateway": "nest start api-gateway",
"start:chat-service": "nest start chat-service",
"start:notification-service": "nest start notification-service"
 }
```
7️⃣ Notes Ensure the queue name in rabbitmqConfig matches in all services (chat_queue). Start Notification Service first to avoid losing messages. Use durable: false for testing; set true in production for persistent messages. RabbitMQ Management UI is helpful for debugging messages and queues. 

8️⃣ References NestJS Microservices Docs RabbitMQ Official Docs Docker RabbitMQ Image ✅ Summary Start RabbitMQ (Docker or local). 
Open 3 terminals and run each service: npm run start:chat-service npm run start:notification-service npm run start:api-gateway Send a POST request to /chat/send with message data.
Check Notification Service logs to see the message received.

