#create
curl -s http://localhost:3000/wallet/createWallet \
  -H 'Content-Type: application/json' \
  -d '{"owner_name":"Faizan","USERID":"user-123"}'

# {"Wallet_ID":"VNL-d56eec6ffa19494d"}%  example response



#read
curl -s http://localhost:3000/wallet/getWallet \
  -H 'Content-Type: application/json' \
  -d '{"walletID":"VNL-d56eec6ffa19494d"}'

# {
#   "WALLET_ID": "VNL-d56eec6ffa19494d",
#   "WALLET_CREATION_DATE": "2025-09-02T08:51:46.612Z",
#   "WALLET_BALANCE": 150.75,
#   "WALLET_STATE": true
# }

#update

curl -s http://localhost:3000/wallet/UpdateWallet \
  -H 'Content-Type: application/json' \
  -d '{"WALLET_ID":"VNL-d56eec6ffa19494d","NEW_BALANCE":250.75}'

# {
#   "IS_UPDATED": true,
#   "OLD_BALANCE": 150.75,
#   "NEW_BALANCE": 150.75,
#   "DRIFT_BALANCE": 0
# }

#delete

curl -s http://localhost:3000/wallet/DeleteWallet \
  -H 'Content-Type: application/json' \
  -d '{"WALLET_ID":"VNL-d56eec6ffa19494d"}'
