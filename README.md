# B3 Production
[Live Server](https://cscloud7-217.lnu.se/)

# Real-Time GitLab Issues Application

A production-ready web application that displays GitLab issues in real time. This application integrates GitLab's REST API and webhooks with Socket.IO to deliver instant updates on issue creation, updates, or status changes—all wrapped in a modern, nostalgic dark theme with animated, card-based UI elements.

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Deployment with Nginx](#deployment-with-nginx)
- [Usage](#usage)
- [License](#license)

## Features

- **Real-Time Updates:** Automatically updates the issues list without a page refresh.
- **GitLab Integration:** Retrieves issues via GitLab's REST API and receives updates via webhooks.
- **Modern UI:** Nostalgic, dark-themed design with animated issue cards.
- **Secure Deployment:** Runs behind an Nginx reverse proxy with HTTPS/TLS protection.
- **Modular & Scalable:** Clean code separation and modular architecture.

## Architecture

The application is built with the following technologies:
- **Node.js & Express:** Server framework for handling API routes, static files, and webhooks.
- **Socket.IO:** Enables real-time, bidirectional communication between the server and clients.
- **Axios:** Makes HTTP requests to the GitLab REST API.
- **PM2:** Manages the Node.js process in production.
- **dotenv:** Manages configuration through environment variables.
- **Nginx Reverse Proxy:** Provides HTTPS/TLS encryption and forwards client requests to the Node.js server.



## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/gitlab-issues-app.git
   cd gitlab-issues-app
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```

## Configuration
Create a .env file in the root directory with the following variables:
```env
PORT=5001
GITLAB_API_URL=https://gitlab.com/api/v4
GITLAB_PROJECT_ID=your_project_id_or_namespace/project
GITLAB_TOKEN=your_gitlab_personal_access_token
GITLAB_WEBHOOK_TOKEN=your_secret_webhook_token
```
## Running the Application
### Development Mode
   ```bash
   npm run dev
   ```

### Production Mode
   ```bash
   pm2 start ecosystem.config.js --env production
   pm2 logs
   ```

## Deployment with Nginx
  ```
  server {
    server_name cscloud7-217.lnu.se;

    location / {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Port $server_port;
    }

    listen 443 ssl;
    listen [::]:443 ssl ipv6only=on;
    ssl_certificate /etc/letsencrypt/live/cscloud7-217.lnu.se/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/cscloud7-217.lnu.se/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
}

server {
    if ($host = cscloud7-217.lnu.se) {
        return 301 https://$host$request_uri;
    }
    listen 80;
    listen [::]:80;
    server_name cscloud7-217.lnu.se;
    return 404;
}
  ```

## Usage 
### Access the Application:
  ```
  https://cscloud7-217.lnu.se
  ```

  