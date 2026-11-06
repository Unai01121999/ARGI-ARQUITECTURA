# Despliegue

## Opción recomendada: Vercel
1. Importa el repositorio en Vercel (framework detectado: Next.js).
2. Variables de entorno (*Settings → Environment Variables*): las de `.env.example`.
3. Añade el dominio en *Settings → Domains*; Vercel emite el certificado SSL y redirige a HTTPS.

## Servidor propio (Node.js + Nginx)
```bash
npm ci
npm run build
PORT=3000 npm start      # gestiónalo con pm2 o systemd
```
Nginx como proxy inverso hacia `http://127.0.0.1:3000`, pasando `Host`, `X-Forwarded-For`,
`X-Forwarded-Proto` y `X-Forwarded-Host`. Certificado y redirección: ver `SEGURIDAD.md`.

## Lista de comprobación antes de publicar
- [ ] Datos reales en `src/config/site.ts` (NAP, CIF, redes, coordenadas).
- [ ] `NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_WHATSAPP_NUMBER` definidos.
- [ ] Resend configurado y una prueba de envío real recibida.
- [ ] Proyectos, equipo y fotografías reales.
- [ ] Textos legales revisados (`[completar]`).
- [ ] HTTPS activo y redirección HTTP→HTTPS comprobada.
- [ ] Search Console: verificar dominio y enviar `/sitemap.xml`.
- [ ] PageSpeed Insights sobre la URL definitiva.
