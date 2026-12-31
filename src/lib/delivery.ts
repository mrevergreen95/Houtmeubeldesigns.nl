import {company} from './heroSettings';
const inFlight=new Set<string>();
export async function deliver(data:Record<string,unknown>){
  if(!company.liveLeadsEnabled) throw Error('Demo');
  const key=String(data.lead_id);
  if(!data.lead_id||inFlight.has(key)||data.fax_number) throw Error('Ongeldige aanvraag');
  inFlight.add(key);
  try {
    const payload={...data,client_id:company.clientId,portal_url:company.portalUrl,telegram_chat_id:company.telegramChatId,ontvanger_email:company.leadEmail,bedrijfsnaam:company.name,review_url:company.reviewUrl};
    return await fetch(company.webhook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
  } finally {inFlight.delete(key)}
}
