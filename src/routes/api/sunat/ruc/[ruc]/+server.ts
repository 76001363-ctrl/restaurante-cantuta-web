import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ params }) => {
  if (!/^\d{11}$/.test(params.ruc)) {
    return json({ message: 'El RUC debe contener exactamente 11 dígitos.' }, { status: 400 });
  }

  const suffix = params.ruc.slice(-4);
  return json({
    ruc: params.ruc,
    razonSocial: `EMPRESA SIMULADA RUC ${suffix} S.A.C.`,
    direccion: `Dirección ficticia generada para pruebas · RUC terminado en ${suffix}`,
    simulated: true
  });
};
