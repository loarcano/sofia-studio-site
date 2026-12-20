FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
COPY sofia-hero.jpg /usr/share/nginx/html/sofia-hero.jpg
COPY demos/ /usr/share/nginx/html/demos/
COPY en/ /usr/share/nginx/html/en/
COPY ru/ /usr/share/nginx/html/ru/
COPY zh/ /usr/share/nginx/html/zh/
COPY pt/ /usr/share/nginx/html/pt/
COPY fr/ /usr/share/nginx/html/fr/
COPY de/ /usr/share/nginx/html/de/
COPY ar/ /usr/share/nginx/html/ar/
COPY id/ /usr/share/nginx/html/id/
COPY th/ /usr/share/nginx/html/th/
COPY sitemap.xml /usr/share/nginx/html/sitemap.xml
COPY robots.txt /usr/share/nginx/html/robots.txt
RUN mkdir -p /etc/nginx/templates && printf 'server {\n  listen ${PORT};\n  server_name _;\n  if ($host = www.sofiastudio.agency) { return 301 https://sofiastudio.agency$request_uri; }\n  root /usr/share/nginx/html;\n  index index.html;\n  location = /index.html { add_header Cache-Control "no-cache, must-revalidate"; }\n  location = / { add_header Cache-Control "no-cache, must-revalidate"; try_files /index.html =404; }\n  location ~ ^/(en|ru|zh|pt|fr|de|ar|id|th)/$ { add_header Cache-Control "no-cache, must-revalidate"; try_files $uri/index.html =404; }\n  location / { try_files $uri $uri/ /index.html; }\n}\n' > /etc/nginx/templates/default.conf.template
