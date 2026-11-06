# Seguridad

## Implementado en el código
- **Cabeceras de seguridad** (`next.config.ts`): Content-Security-Policy, Strict-Transport-Security
  (HSTS, 2 años, `includeSubDomains; preload`), X-Content-Type-Options, X-Frame-Options/`frame-ancestors`,
  Referrer-Policy, Permissions-Policy, Cross-Origin-Opener-Policy. Se elimina `X-Powered-By`.
- **CSP**: solo recursos propios; iframes únicamente de Google Maps; `upgrade-insecure-requests`
  en producción. Usa `'unsafe-inline'` para los scripts de hidratación de Next.js en páginas
  estáticas; para eliminarlo habría que usar nonces vía `proxy.ts`, lo que obliga a renderizado
  dinámico (peor rendimiento). Valora el compromiso antes de cambiarlo.
- **Formulario**: validación y saneamiento en servidor, escape HTML del correo, límite de tamaño,
  limitación de peticiones por IP, campo trampa, tiempo mínimo y comprobación de `Origin`.
  El limitador es en memoria; en despliegues serverless con varias instancias conviene usar un
  almacén compartido (p. ej. Upstash Redis) o añadir Cloudflare Turnstile.
- **Secretos**: las claves privadas (`RESEND_API_KEY`) solo se leen en el servidor. Nunca
  pongas secretos en variables `NEXT_PUBLIC_*`. `.env*` está en `.gitignore` (salvo `.env.example`).

## HTTPS y certificado SSL/TLS (producción)
> El certificado **no está instalado todavía**: depende del dominio y del hosting definitivos.

1. **Apunta el dominio** al hosting (registros DNS `A`/`AAAA` o `CNAME` que indique el proveedor).
2. **Emite el certificado** en el panel del hosting:
   - *Vercel / Netlify / Cloudflare Pages*: automático (Let's Encrypt) al añadir el dominio.
   - *VPS (Nginx)*: `sudo certbot --nginx -d argiarquitectura.com -d www.argiarquitectura.com`
     (renovación automática con el *timer* de certbot; compruébalo con `sudo certbot renew --dry-run`).
   - *Hosting compartido (cPanel/Plesk)*: activa «Let's Encrypt» / «AutoSSL» para el dominio.
3. **Redirige HTTP → HTTPS** (y elige `www` o sin `www` como canónico):
   - Vercel/Netlify/Cloudflare lo hacen por defecto (en Cloudflare: *SSL/TLS → Full (strict)* y
     *Always Use HTTPS*).
   - Nginx:
     ```nginx
     server {
       listen 80;
       server_name argiarquitectura.com www.argiarquitectura.com;
       return 301 https://www.argiarquitectura.com$request_uri;
     }
     ```
4. Define `NEXT_PUBLIC_SITE_URL=https://www.tu-dominio.com` y vuelve a compilar.
5. **Verifica**: https://www.ssllabs.com/ssltest/ (objetivo A/A+) y https://securityheaders.com.
6. Solo cuando HTTPS funcione de forma estable en todos los subdominios, valora enviar el dominio a
   https://hstspreload.org (la cabecera HSTS ya incluye `preload`; si no quieres esto, elimina
   `preload` en `next.config.ts`).
