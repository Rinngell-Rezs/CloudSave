FROM node:20-alpine 

EXPOSE 8080

ENV PORT=8080

WORKDIR /home/frontend

COPY ./package.json /home/frontend/package.json

RUN npm i /home/frontend

COPY . /home/frontend

CMD ["npm", "run", "dev"]
