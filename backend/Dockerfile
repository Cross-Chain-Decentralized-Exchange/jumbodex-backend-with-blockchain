FROM node:23-slim AS backend-builder
WORKDIR /backend
COPY package*.json /backend
RUN npm install
COPY . /backend


FROM node:23
WORKDIR /currentBackend
COPY --from=backend-builder /backend /currentBackend
EXPOSE 8000
RUN npm run build
CMD [ "npm", "start" ]

