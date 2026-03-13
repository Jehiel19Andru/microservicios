# Agenda - Microservicios Distribuidos con Nginx y MongoDB Cluster

Este proyecto implementa una arquitectura de microservicios balanceada mediante **Nginx**, conectada a un clúster distribuido de **MongoDB** con Replica Sets.

## 🚀 Requisitos Previos

Antes de levantar este proyecto, es **obligatorio** tener en funcionamiento el clúster de base de datos:
1. Clonar y ejecutar: [replicacion_base_de_datos](https://github.com/Jehiel19Andru/replicacion_base_de_datos.git).
2. Verificar que la red externa existe con el comando:
   `docker network ls | grep dockercompose_default`

## 🛠️ Instalación y Despliegue

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Jehiel19Andru/microservicios.git
   cd microservicios
   ```

2. **Configurar Permisos (Linux):**
   Asegúrate de que el archivo de configuración de Nginx sea legible:
   ```bash
   chmod 644 nginx/nginx.conf
   ```

3. **Levantar la infraestructura:**
   Construye las imágenes y levanta los contenedores:
   ```bash
   docker compose up -d --build
   ```

## 🏗️ Arquitectura del Sistema
El sistema utiliza **Nginx** como Reverse Proxy para balancear la carga:
- **MS1 & MS1_1 (Usuarios):** Conectados al Replica Set `rs0` (Nodos 1, 2 y 3).
- **MS2 & MS2_2 (Contactos):** Conectados al Replica Set `rs1` (Nodos 4, 5 y 6).

## 📋 Verificación
- **Check de contenedores:** `docker compose ps`
- **Logs de conexión:** `docker logs -f ms1` o `docker logs -f ms2`

## 🧪 Endpoints (Puerto 80)
- **Usuarios:** `GET http://localhost/api1/users/`
- **Contactos:** `GET http://localhost/api2/contacts/`
