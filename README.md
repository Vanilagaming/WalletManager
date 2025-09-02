# VanilaCoin Wallet Address Allocation Unit – REST API

Stack: **Node.js + Express + MongoDB (Mongoose)**

## Endpoints

- `POST /wallet/getWallet`  
  **Body**: `{ "walletID": "VNL-..." }`  
  **Response**: `{ WALLET_ID, WALLET_CREATION_DATE, WALLET_BALANCE, WALLET_STATE }`

- `POST /wallet/createWallet`  
  **Body**: `{ "owner_name": "Alice", "USERID": "user-123", "Creation_Date": "2025-01-01T00:00:00Z" }` (Creation_Date optional)  
  **Response**: `{ "Wallet_ID": "VNL-..." }`

- `POST /wallet/UpdateWallet`  
  **Body**: `{ "WALLET_ID": "VNL-...", "NEW_BALANCE": 42.5 }`  
  **Response**: `{ IS_UPDATED, OLD_BALANCE, NEW_BALANCE, DRIFT_BALANCE }`

- `POST /wallet/DeleteWallet`  
  **Body**: `{ "WALLET_ID": "VNL-..." }`  
  **Response**: `{ IS_DELETED }`

- `GET /health/full`  
  **Response**: `{ backend: "HealthOK", database: "HealthOK" }`

## Quick Start (Local)

```bash
# 1) Install deps
npm i

# 2) Start MongoDB (Docker example)
docker run -d --name mongo -p 27017:27017 mongo:7

# 3) Configure environment
cp .env.example .env

# 4) Run the API
npm run dev
```

## Docker Compose

```bash
docker compose up --build
```

## cURL Examples

```bash
# Create a wallet
curl -s http://localhost:3000/wallet/createWallet -H 'Content-Type: application/json'   -d '{"owner_name":"Faizan","USERID":"u-1"}'

# Get wallet
curl -s http://localhost:3000/wallet/getWallet -H 'Content-Type: application/json'   -d '{"walletID":"VNL-xxxxxxxxxxxxxx"}'

# Update wallet balance
curl -s http://localhost:3000/wallet/UpdateWallet -H 'Content-Type: application/json'   -d '{"WALLET_ID":"VNL-xxxxxxxxxxxxxx","NEW_BALANCE":123.45}'

# Delete wallet
curl -s http://localhost:3000/wallet/DeleteWallet -H 'Content-Type: application/json'   -d '{"WALLET_ID":"VNL-xxxxxxxxxxxxxx"}'

# Health
curl -s http://localhost:3000/health/full
```
