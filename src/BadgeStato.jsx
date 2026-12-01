function BadgeStato({ stato }) {
  // Scelgo la scritta in base allo stato
  const testo = stato === "ok" ? "OK"
    : stato === "attenzione" ? "Attenzione"
    : stato === "critico" ? "Critico"
    : "Offline"

  return <span className={`badge badge-${stato}`}>{testo}</span>
}

export default BadgeStato