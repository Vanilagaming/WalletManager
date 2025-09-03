npm i
docker run -d --name mongo -p 27017:27017 mongo:7
docker start mongo
npm run dev                     # starts on http://localhost:3000
