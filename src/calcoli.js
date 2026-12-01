export const SOGLIE = { attenzione: 70, critico: 90 }

// Decide lo stato di un server. L'ordine dei controlli è importante
export function statoServer(server) {
  return server.online === false ? "offline"
    : server.cpu >= SOGLIE.critico ? "critico"
    : server.cpu >= SOGLIE.attenzione ? "attenzione"
    : "ok"
}

// Conta i server che hanno un certo stato
export function contaPerStato(servers, stato) {
  const trovati = servers.filter(s => statoServer(s) === stato)
  return trovati.length
}

// Media della CPU dei server accesi
export function cpuMedia(servers) {
  const accesi = servers.filter(s => s.online)

  if (accesi.length === 0) {
    return null
  }

  // reduce parte da 0 e aggiunge una CPU alla volta
  const somma = accesi.reduce((totale, s) => totale + s.cpu, 0)
  return somma / accesi.length
}

// Server acceso con la latenza più alta
export function piuLento(servers) {
  const accesi = servers.filter(s => s.online)

  // reduce tiene da parte il più lento trovato finora
  return accesi.reduce((lento, s) => {
    if (lento === null || s.latenza > lento.latenza) {
      return s
    }
    return lento
  }, null)
}

// Cerca un server per nome
export function trovaServer(servers, nome) {
  return servers.find(s => s.nome === nome)
}