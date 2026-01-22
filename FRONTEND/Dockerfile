FROM node:18 as build-stage 

COPY package*.json  ./

RUN npm install 


COPY . .

RUN npm run build 

FROM nginx:alpine 


COPY --from=build-stage /app/builf /usr/share/nginx/html 


EXPOSE 80  

