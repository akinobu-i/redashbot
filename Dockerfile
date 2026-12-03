# Keep the image tag in sync with the "playwright" version in package.json.
FROM mcr.microsoft.com/playwright:v1.65.1-noble

USER root
RUN apt-get update -y \
  && apt-get install -y --no-install-recommends fonts-noto-cjk \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /home/pwuser/redashbot
RUN chown pwuser:pwuser /home/pwuser/redashbot

USER pwuser
COPY --chown=pwuser:pwuser package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --chown=pwuser:pwuser . .

EXPOSE 3000
CMD [ "npm", "start" ]
