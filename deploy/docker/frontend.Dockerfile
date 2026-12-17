FROM nginx:1.27-alpine

COPY deploy/docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY FoodieHub/frontend /usr/share/nginx/html

EXPOSE 80

