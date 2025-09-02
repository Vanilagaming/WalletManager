npm i
cp .env.example .env            # edit MONGODB_URI if needed
docker run -d --name mongo -p 27017:27017 mongo:7
npm run dev                     # starts on http://localhost:3000