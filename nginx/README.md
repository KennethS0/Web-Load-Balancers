# NGINX Load Balancer
This folder contains 2 configurations files that are used in order to execute an NGINX server that balances the load through a **Round Robin** algorithm.

It redirects traffic to two different applications. One that is hosted in Python with Flask and Gunicorn, and another node application.

The `ngxin.conf` file can be edited to suit your needs, you can find more information on how to configure your load balancer [here](https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/).

In order to run all the needed servers automatically just execute the following command:
```
docker compose -f docker-compose.yml up -d
```