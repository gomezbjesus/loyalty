/* FILE: /api/get-client.js  (Vercel Serverless function - Node 18) */
// Replace with Firestore or Airtable integration. This is a minimal demo returning an object.

export default async function handler(req, res){
  const id = req.query.id || 'demo-guest';
  // DEMO: in production read from Firestore
  const demo = {
    id: id,
    name: id==='demo-guest'? 'Invitado' : 'Juan Pérez',
    visits: id==='demo-guest'? 0 : 3,
    lastVisit: id==='demo-guest'? null : '2026-01-12'
  }
  res.setHeader('Cache-Control','s-maxage=1, stale-while-revalidate');
  res.status(200).json(demo);
}


/* README - Pasos rápidos para desplegar (resumen)
1) Crear repo en GitHub.
2) Subir archivos.
3) Conectar repo en Vercel (free) y desplegar.
4) Crear proyecto Firebase (opcional) y reemplazar endpoints demo por Firestore.
5) Generar QR estático para cada cliente apuntando a: https://tu-site.vercel.app/?id=<clientId>
6) Probar en Android e iPhone, agregar a pantalla de inicio.

Notas de seguridad:
- Protege el endpoint /api/register-visit con un token y CORS restringido.
- No pongas claves en el frontend.
*/

