import "./App.css"
import { sistema, servers, avvisi } from "./dati"
import { contaPerStato, cpuMedia, piuLento, trovaServer } from "./calcoli"
import Intestazione from "./Intestazione"
import Riepilogo from "./Riepilogo"
import GrigliaServer from "./GrigliaServer"
import ServerInEvidenza from "./ServerInEvidenza"
import Avvisi from "./Avvisi"

function App() {
  const online = servers.filter(s => s.online).length
  const cercato = "db-01"

  return (
    <div className="pannello">
      <Intestazione
        nome={sistema.nome}
        aggiornato={sistema.aggiornato}
        online={online}
        totale={servers.length}
      />
      <Riepilogo
        ok={contaPerStato(servers, "ok")}
        attenzione={contaPerStato(servers, "attenzione")}
        critici={contaPerStato(servers, "critico")}
        offline={contaPerStato(servers, "offline")}
        mediaCpu={cpuMedia(servers)}
        lento={piuLento(servers)}
      />
      <GrigliaServer servers={servers} />
      <ServerInEvidenza
        cercato={cercato}
        server={trovaServer(servers, cercato)}
      />
      <Avvisi elenco={avvisi} />
    </div>
  )
}

export default App

/*
1. Con sette server la griglia ne mostrerebbe solo sei, perché le schede sono
   scritte a mano (il riepilogo li conterebbe tutti e sette). Con cinque,
   servers[5] sarebbe undefined: leggere "online" darebbe un errore e la
   pagina diventerebbe bianca.
2. L'interfaccia è dichiarativa e i dati scendono da App tramite props:
   i componenti descrivono cosa mostrare in base ai dati ricevuti.
*/