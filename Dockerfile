FROM node:18.20.4

RUN mkdir app
WORKDIR app


COPY package*.json ./
RUN npm ci --legacy-peer-deps --no-audit --no-fund

COPY . ./
RUN npm run build


ENV NODE_ENV=production
ENV HOST=0.0.0.0
EXPOSE 80
ENTRYPOINT ["npm", "start"]
