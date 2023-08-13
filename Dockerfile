FROM nginx:alpine

COPY docker/prod/default.conf /etc/nginx/conf.d/
RUN rm -rf /usr/share/nginx/webapp/*
COPY /dist/rendvedelem-client /usr/share/nginx/webapp

CMD ["nginx", "-g", "daemon off;"]
