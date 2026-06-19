# careval3-app

T3 Project for Class CS-4720 W02 - KSU

This is a simple Nginx web application deployed with Kubernetes.

The project is built locally using Docker and Minikube, then later deployed to the class K3s private cloud.

## Project Files

- `index.html` - Simple web page served by Nginx.
- `Dockerfile` - Builds the Docker image using `nginx:alpine`.
- `minikube-deployment.yaml` - Kubernetes Deployment and Service for local Minikube.
- `k3s-deployment.yaml` - Kubernetes Deployment, Service, and Ingress for the class K3s cluster.

## Requirements

- Docker
- Minikube
- kubectl
- Git
- GitHub account
- KSU VPN access
- Class kubeconfig file

## Build the Docker Image for Minikube

Start Minikube:

```bash
minikube start
eval "$(minikube docker-env)"
docker build -t [name-app]:v1 .
docker images | grep [name-app]
```

Deploy to Minikube:

```bash
kubectl apply -f minikube-deployment.yaml
kubectl get deployments
kubectl get pods
kubectl get services
minikube service careval3-app
```

By the end, the output will be the Application opened in your local browser
