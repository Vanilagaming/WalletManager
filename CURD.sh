curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"secret"}'

curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"secret"}'

# {
#   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YjdkY2NiYTIxZTMwMWMzZmYxNmVkZSIsImlhdCI6MTc1Njg4MDE3OCwiZXhwIjoxNzU2ODgzNzc4fQ.BNdKNwWvLShhp5n47dPMtDOGIbiNw6toEj7bSUuqmIU"
# }

curl -X POST http://localhost:3000/wallet/createWallet \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YjdkY2NiYTIxZTMwMWMzZmYxNmVkZSIsImlhdCI6MTc1Njg4MDE3OCwiZXhwIjoxNzU2ODgzNzc4fQ.BNdKNwWvLShhp5n47dPMtDOGIbiNw6toEj7bSUuqmIU" \
  -d '{"owner_name":"Faizan","USERID":"user-123"}'
# {"Wallet_ID":"68b7e151902e9f5e0d26d6a2"}%  

curl -X POST http://localhost:3000/wallet/getWallet \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YjdkY2NiYTIxZTMwMWMzZmYxNmVkZSIsImlhdCI6MTc1Njg4MDE3OCwiZXhwIjoxNzU2ODgzNzc4fQ.BNdKNwWvLShhp5n47dPMtDOGIbiNw6toEj7bSUuqmIU" \
  -d '{"walletID":"68b7e151902e9f5e0d26d6a2"}'

curl -X POST http://localhost:3000/wallet/updateWallet \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YjdkY2NiYTIxZTMwMWMzZmYxNmVkZSIsImlhdCI6MTc1Njg4MDE3OCwiZXhwIjoxNzU2ODgzNzc4fQ.BNdKNwWvLShhp5n47dPMtDOGIbiNw6toEj7bSUuqmIU" \
  -d '{"WALLET_ID":"68b7e151902e9f5e0d26d6a2","NEW_BALANCE":2000}'

curl -X POST http://localhost:3000/wallet/deleteWallet \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YjdkY2NiYTIxZTMwMWMzZmYxNmVkZSIsImlhdCI6MTc1Njg4MDE3OCwiZXhwIjoxNzU2ODgzNzc4fQ.BNdKNwWvLShhp5n47dPMtDOGIbiNw6toEj7bSUuqmIU" \
  -d '{"WALLET_ID":"68b7e151902e9f5e0d26d6a2"}'

curl http://localhost:3000/health/full