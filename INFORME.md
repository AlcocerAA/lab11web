# Informe de cambios de UI — Tarjetas de Usuario

Resumen breve:

- Diseño en tema oscuro con fondo estrellado animado.
- `UserCard` con contorno RGB visible, hover 3D, y sombras profundas.
- `Button` con estilo neon/glow y comportamiento como Client Component.
- Reutilización de `UserCard` mediante un array y `CardContainer` que usa `props.children`.
- Integración de íconos con `@heroicons/react`.

Fragmentos y explicaciones (código representativo):

**1) Componente `UserCard` (React, usa CSS Modules)**

```jsx
// components/Usercard.js
import styles from './UserCard.module.css';
import { EnvelopeIcon } from '@heroicons/react/24/outline';

export default function UserCard({ name, email, image }) {
  return (
    <article className={styles.card}>
      <img className={styles.avatar} src={image} alt={name} />
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.email}><EnvelopeIcon width={18} height={18} />{email}</div>
      </div>
    </article>
  );
}
```

Explicación: `UserCard` es un componente presentacional que importa estilos desde `UserCard.module.css`. Mantener la responsabilidad separada facilita el reuso.

**2) Estilos con Tailwind + CSS Modules**

Tailwind se usa para layout general (grid, espaciado) y los módulos CSS para efectos locales (RGB border, blur, máscara):

```css
/* components/UserCard.module.css */
.card { position: relative; overflow: hidden; border-radius: 12px; }
.card::after {
  content: '';
  position: absolute; inset: 0; padding: 2px; border-radius: 12px;
  background: linear-gradient(90deg,#7c3aed,#06b6d4,#f43f5e,#7c3aed);
  background-size: 300% 100%;
  -webkit-mask: linear-gradient(#fff,#fff) content-box, linear-gradient(#fff,#fff);
  -webkit-mask-composite: xor; mask-composite: exclude;
  opacity: 1; animation: borderFlow 1.2s linear infinite;
}
@keyframes borderFlow { from { background-position: 0% 50% } to { background-position: 100% 50% } }
```

Explicación: Tailwind gestiona la estructura; CSS Modules encapsula el efecto visual avanzado.

**3) `Button.jsx` (Client Component) — visual y manejos de eventos**

```jsx
// components/Button.jsx
"use client";
import cx from 'clsx';

export default function Button({ children, className, onClick }) {
  return (
    <button onClick={onClick} className={cx('neon-btn px-4 py-2 rounded-md', className)}>
      {children}
    </button>
  );
}
```

CSS global para el glow (`src/app/globals.css`):

```css
.neon-btn { box-shadow: 0 6px 22px rgba(124,58,237,0.18), 0 0 30px rgba(6,182,212,0.06) inset; }
.neon-btn:hover { transform: translateY(-3px) scale(1.02); box-shadow: 0 12px 42px rgba(124,58,237,0.26); }
```

Explicación: `Button.jsx` se marca como cliente con `"use client"` para poder manejar eventos como `onClick`.

**4) Reutilizar `UserCard` mostrando múltiples usuarios (array -> map)**

```jsx
// src/app/page.js (fragmento)
const users = [ /* array de objetos {id,name,email,image} */ ];

return (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {users.map(u => (
      <CardContainer key={u.id} title={u.name}>
        <UserCard name={u.name} email={u.email} image={u.image} />
      </CardContainer>
    ))}
  </div>
)
```

Explicación: renderizado declarativo con `map` y `key` para listas.

**5) `CardContainer` usando `props.children`**

```jsx
// components/CardContainer.jsx
export default function CardContainer({ title, children, className = '' }) {
  return (
    <div className={`p-2 ${className}`}>
      {title && <h4 className="text-sm text-muted mb-2">{title}</h4>}
      <div className="bg-[rgba(255,255,255,0.02)] rounded-lg">{children}</div>
    </div>
  );
}
```

Explicación: `props.children` permite envolver cualquier contenido dentro de la tarjeta sin acoplar el contenedor a un tipo concreto de contenido.

**6) Integración de íconos con Heroicons**

Instalación:

```bash
npm install @heroicons/react
```

Import y uso (ejemplo en `UserCard`):

```jsx
import { EnvelopeIcon } from '@heroicons/react/24/outline';
// ... <EnvelopeIcon width={18} height={18} />
```

Explicación: Heroicons provee componentes SVG listos para React; se usan directamente en JSX.

**7) Puntos adicionales y notas**

- Separación de preocupaciones: layout con Tailwind, estilos avanzados con CSS Modules.
- Client vs Server: componentes que manejan eventos deben declararse con `"use client"` (p. ej. `Button`).
- Compatibilidad: la técnica `mask` funciona bien en navegadores modernos; para mayor compatibilidad usar fallback `box-shadow` o un pseudo-elemento coloreado.

Si quieres, puedo:
- añadir estos fragmentos al README o generar un PDF con el informe,
- incluir una sección de pasos para reproducir el entorno (`npm install`, `npm run dev`),
- o extraer los fragmentos reales desde los archivos del proyecto y mostrarlos de forma completa.

---
Última actualización: cambios visuales y estructurales aplicados al repositorio.
