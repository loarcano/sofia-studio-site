FROM node:22-alpine
WORKDIR /app
COPY . /app
RUN rm -rf /app/data /app/checks /app/i18n /app/media-generation-* 2>/dev/null; true
ENV DATA_DIR=/data
CMD ["node","server.js"]
