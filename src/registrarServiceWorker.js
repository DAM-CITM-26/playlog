export function registrarServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return

  const registrar = () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
      scope: import.meta.env.BASE_URL,
      updateViaCache: 'none',
    }).catch((error) => {
      console.error('No se pudo preparar la apertura sin conexión de Playlog.', error)
    })
  }

  if (document.readyState === 'complete') {
    registrar()
  } else {
    window.addEventListener('load', registrar, { once: true })
  }
}
