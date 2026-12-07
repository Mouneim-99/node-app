# Dockerfile for Node.js application

#base stage
FROM node as base 

WORKDIR /app
COPY package.json .
EXPOSE 4000

# development stage
FROM base as development    

RUN npm install
COPY . .
CMD ["npm", "run", "start-dev" ]     


# production stage
FROM base as production   

RUN npm install --only=production
COPY . .
CMD ["npm", "start" ]   
    