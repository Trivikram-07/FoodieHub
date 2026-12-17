$ErrorActionPreference = "Stop"
Set-Location (Resolve-Path "$PSScriptRoot\..\..")

docker build -f deploy/docker/frontend.Dockerfile -t foodiehub/frontend:latest .
docker build -f deploy/docker/api.Dockerfile -t foodiehub/api:latest .

$services = @{
    "admin" = "admin-service"
    "gateway" = "api-gateway"
    "auth" = "auth-service"
    "cart" = "cart-service"
    "delivery" = "delivery-service"
    "inventory" = "inventory-service"
    "menu" = "menu-service"
    "notifications" = "notification-service"
    "orders" = "order-service"
    "payments" = "payment-service"
    "promotions" = "promotion-service"
    "restaurants" = "restaurant-service"
    "reviews" = "review-service"
    "search" = "search-service"
    "users" = "user-service"
}

foreach ($entry in $services.GetEnumerator()) {
    docker build `
        -f deploy/docker/backend.Dockerfile `
        -t "foodiehub/$($entry.Value):latest" `
        "FoodieHub/backend/$($entry.Value)"
}
