/* FILE: /api/register-visit.js (Vercel function - registra la visita) */
// En producción este endpoint debe validar un token en headers, usar Firestore/Airtable y aplicar lógica de redención

export default async function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end();
  const body = req.body || {};
  const id = body.id;
  // Demo: simula incremento
  const visits = (body.current||0) + 1;
  const isReward = visits >= 6;
  // En real: actualizar DB, si isReward entonces poner visits=0 o aplicar marca
  res.status(200).json({id,visits,isReward,lastVisit:new Date().toISOString()});
}
