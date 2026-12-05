# Proyecto final — DevOps CI/CD

**Electiva 2 | ITLA**  
**Ángel González Muñoz**

Aplicación web Hola Mundo en Node.js, con pruebas unitarias e integración HTTP, empaquetada con Docker y desplegada mediante GitHub Actions.

## Desarrollo

```bash
npm ci
npm test
npm start
```

El proyecto incluye 7 pruebas unitarias del router y 5 pruebas de integración HTTP.

Pruebas por separado: `npm run test:unit` y `npm run test:integration`.

## Docker

```bash
docker build -t final-electiva2 .
docker run --rm -p 3000:3000 final-electiva2
```

Aplicación: `http://localhost:3000`. Healthcheck: `/health`.

## CI/CD

Cada push a `main` ejecuta las pruebas, construye y verifica el contenedor, publica la imagen en Docker Hub y despliega en Render por digest SHA-256. El pipeline comprueba el estado del despliegue y la respuesta HTTP de producción.

Secrets: `DOCKERHUB_TOKEN`, `RENDER_API_KEY` y `RENDER_SERVICE_ID`.

- [Aplicación en producción](https://final-electiva2.onrender.com)
- [Docker Hub](https://hub.docker.com/r/xneunoro/final-electiva2)
- [GitHub Actions](https://github.com/xNeuNoRo/final_electiva2/actions)
