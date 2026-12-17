FoodieHub
=========

This workspace contains a basic multi-service demo website.

Preset login
------------

- Email: `admin@foodiehub.com`
- Password: `Admin@123`

Start the website
-----------------

From the workspace root:

```powershell
node scripts/start-all.js
```

Open `http://localhost:5000/dashboard.html`.

Each service has a dedicated frontend page under `frontend/services/` and a
separate Node backend on ports 5101-5115.

Docker Compose
--------------

Build and start the complete stack:

```powershell
docker compose up --build
```

Open `http://localhost:8081/dashboard.html`.

Build individual Kubernetes-compatible images:

```powershell
.\deploy\docker\build.ps1
```

Kubernetes
----------

Update `deploy/kubernetes/secret.example.yaml` with real database credentials,
then apply it. Then deploy the application:

```powershell
kubectl apply -f deploy/kubernetes/secret.example.yaml
.\deploy\kubernetes\deploy.ps1
```

The deployment uses the `foodiehub` namespace and expects an ingress-nginx
controller. Add `foodiehub.local` to your hosts file or replace it with a DNS
name in `deploy/kubernetes/ingress.yaml`.