import { services } from './services.js'
import { layout, intro, button, overline } from './layout.js'
import { icon } from './icons.js'

export const contact = () =>
  layout(
    '/contacto/',
    'Contacto',
    'Cuéntenos sobre su proyecto de inteligencia artificial, formación o automatización de procesos.',
    `
<div class="wrap contact section">
  <div>
    ${intro('Contacto', 'Hablemos de', 'su proyecto.', 'Cuéntenos qué quiere mejorar en su empresa. Con esa información podremos preparar una primera conversación.')}
    <div class="contact-help">
      <h3>¿Por dónde empezar?</h3>
      <p>Describa una tarea que le quite tiempo a su equipo, una decisión que le cueste tomar o una habilidad que necesite desarrollar.</p>
    </div>
  </div>
  <div class="form-panel">
    <form id="contact" method="post" action="/api/contacto">
      <div class="field"><label for="name">Nombre completo</label><input required autocomplete="name" id="name" name="name" maxlength="100" minlength="2" placeholder="Su nombre"></div>
      <div class="field"><label for="email">Correo electrónico</label><input type="email" required autocomplete="email" id="email" name="email" maxlength="254" placeholder="nombre@empresa.com"></div>
      <div class="field"><label for="company">Empresa <span>(opcional)</span></label><input autocomplete="organization" id="company" name="company" maxlength="140" placeholder="Nombre de su empresa"></div>
      <div class="field"><label for="interest">¿Qué le interesa?</label><select id="interest" name="interest">
        <option value="general">Quiero orientación</option>
        ${services.map((s) => `<option value="${s.id}">${s.name}</option>`).join('')}
      </select></div>
      <div class="field wide">
        <label for="message">Cuéntenos sobre su proyecto</label>
        <textarea id="message" name="message" required rows="5" minlength="10" maxlength="3000" placeholder="¿Qué proceso o tarea le gustaría mejorar?"></textarea>
        <small>Evite incluir datos confidenciales. Mínimo 10 caracteres.</small>
      </div>
      <label class="consent wide"><input type="checkbox" required name="consent" value="yes"><span>Acepto el uso de mis datos para atender esta consulta según la <a href="/privacidad/" target="_blank" rel="noopener">política de privacidad</a>.</span></label>
      <div class="wide">
        <p class="error" role="alert"></p>
        <button class="btn main-btn" type="submit">Enviar consulta ${icon('upRight')}</button>
      </div>
    </form>
    <div class="success" hidden tabindex="-1">
      ${icon('check', 46)}<h2>Consulta recibida.</h2>
      <p>Gracias por compartir su proyecto. Usaremos el correo que indicó para darle seguimiento.</p>
      <button type="button" class="btn text-link">Enviar otra consulta ${icon('right')}</button>
    </div>
  </div>
</div>`,
    false,
  )

export const privacy = () =>
  layout(
    '',
    'Privacidad',
    'Información sobre los datos que utiliza WebIA Cyber para atender su consulta.',
    `
<div class="wrap section"><div class="prose">
${overline('WebIA Cyber')}<h1>Privacidad</h1>
<h2>Información de contacto</h2>
<p>Al enviar el formulario, autoriza a WebIA Cyber a guardar su nombre, correo electrónico, área de interés, mensaje y, si lo proporciona, el nombre de su empresa. Registramos también la fecha de la solicitud y su consentimiento.</p>
<h2>Uso y almacenamiento</h2>
<p>Guardamos las consultas en una base de datos del servidor para preparar y dar seguimiento a su solicitud. El formulario no lo suscribe a publicidad. Evite enviar información confidencial o datos personales de terceros.</p>
<h2>Acceso, corrección y eliminación</h2>
<p>Para consultar, corregir o solicitar la eliminación de sus datos, envíe una petición a través del <a href="/contacto/">formulario de contacto</a> con el mismo correo que utilizó en su consulta original. Podemos solicitarle que confirme su identidad.</p>
<h2>Navegación</h2>
<p>Este sitio sirve sus fuentes e ilustraciones desde el propio servidor. No utiliza cookies publicitarias ni herramientas de seguimiento de terceros.</p>
${button('Volver a contacto', '/contacto/', 'text-link', 'back')}
</div></div>`,
    false,
  )
