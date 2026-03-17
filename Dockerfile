FROM node:20-alpine

WORKDIR /app

ARG MODO_PADRAO=dev
ENV MODO=${MODO_PADRAO}

COPY package.json ./
RUN npm install --omit=dev

COPY index.js ./
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

VOLUME ["/logs"]

EXPOSE 3000

ENTRYPOINT ["/entrypoint.sh"]
CMD ["npm", "start"]