import { base, type Language } from '../content'

export default function CookieConsent({lang}:{lang:Language}) {
  const es = lang === 'es'
  const settings = es ? 'Configurar cookies' : 'Cookie settings'
  const privacy = <a href={base(lang)+'privacy-policy.html'}>{es ? 'Privacidad' : 'Privacy'}</a>
  const reject = es ? 'Rechazar' : 'Reject all'
  const accept = es ? 'Aceptar' : 'Accept all'
  return <>
    <aside id="consent" aria-label="Cookies" hidden>
      <p>{es ? 'Usamos cookies opcionales para medir visitas, recordar preferencias y personalizar anuncios.' : 'Optional cookies measure visits, remember preferences and personalise ads.'} {privacy}</p>
      <div>
        <button data-customise>{es ? 'Configurar' : 'Settings'}</button>
        <button data-choice="no">{reject}</button><button data-choice="yes">{accept}</button>
      </div>
    </aside>
    <dialog id="settings" aria-labelledby="cookie-title">
      <form method="dialog">
        <h2 id="cookie-title">{settings}</h2>
        <p>{es ? 'Puedes cambiar tu elección en cualquier momento al pie de página.' : 'Change your choices at any time using the link in the footer.'} {privacy}</p>
        <label>{es ? 'Necesarias · siempre activas' : 'Necessary · always on'}<input type="checkbox" checked disabled readOnly /></label>
        <label>{es ? 'Analíticas · medir visitas' : 'Analytics · measure visits'}<input type="checkbox" name="analytics"/></label>
        <label>{es ? 'Funcionales · recordar preferencias' : 'Functional · remember preferences'}<input type="checkbox" name="functional"/></label>
        <label>{es ? 'Marketing · personalizar anuncios' : 'Marketing · personalise ads'}<input type="checkbox" name="marketing"/></label>
        <div><button type="button" data-choice="no">{reject}</button><button type="button" data-choice="yes">{accept}</button></div>
        <button type="submit">{es ? 'Guardar mi selección' : 'Save my choices'}</button>
        <button type="button" id="cancel" aria-label={es ? 'Cerrar' : 'Close'}>×</button>
      </form>
    </dialog>
  </>
}
