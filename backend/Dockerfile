FROM node:20-alpine 

EXPOSE 7000

ENV mongo_URI="mongodb://cloudmanager:cloudsavepassword@mongo:27017"

ENV PORT=7000

WORKDIR /home/backend

COPY ./package.json /home/backend/package.json

RUN npm i /home/backend

COPY . /home/backend

CMD ["npm", "run", "start"]
