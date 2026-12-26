---
title: Pasarela MCP segura para cooperativas
description: Un asistente de IA consulta sistemas internos sin acceso directo a ellos. La pasarela autoriza, calcula, oculta datos personales y audita cada llamada.
publishDate: '2026-12-26'
isFeatured: true
seo:
  description: Prototipo con Java, Spring Boot, Angular y MCP para que una IA consulte sistemas internos con permisos, datos protegidos y auditoría.
  image:
    src: '/pasarela-mcp/asistente.png'
    alt: Chat de ejemplo de la pasarela MCP
---

**Prototipo de portafolio.** Usa datos ficticios y una IA simulada. No está conectado a ninguna cooperativa.

<a href="https://github.com/Jhoannsulca/pasarela-mcp" target="_blank" rel="noopener noreferrer">Ver el código en GitHub</a>

## El problema

Una cooperativa de ahorro y crédito guarda datos personales y financieros de sus socios. Un asistente de IA puede ayudar a consultarlos, pero darle acceso directo a los sistemas es un riesgo.

Esta pasarela se ubica en medio. Usa MCP, un protocolo abierto que permite a una IA usar herramientas externas, y solo ofrece las herramientas permitidas para cada rol.

<svg viewBox="0 0 400 392" role="img" aria-label="Recorrido de una consulta: del chat al asistente, a la pasarela MCP y a los sistemas simulados" style="display:block;width:100%;max-width:400px;margin:2rem auto" fill="none" stroke="currentColor">
<rect x="2" y="2" width="396" height="62" rx="8" stroke-width="1"/>
<g fill="currentColor" stroke="none" text-anchor="middle"><text x="200" y="28" font-size="17" font-weight="600">Chat</text><text x="200" y="50" font-size="14">La persona escribe su pregunta</text></g>
<path d="M200 69v32m-5-6 5 6 5-6"/>
<rect x="2" y="110" width="396" height="62" rx="8" stroke-width="1"/>
<g fill="currentColor" stroke="none" text-anchor="middle"><text x="200" y="136" font-size="17" font-weight="600">Asistente</text><text x="200" y="158" font-size="14">IA simulada que elige la herramienta</text></g>
<path d="M200 177v32m-5-6 5 6 5-6"/>
<rect x="2" y="218" width="396" height="62" rx="8" stroke-width="2.5"/>
<g fill="currentColor" stroke="none" text-anchor="middle"><text x="200" y="244" font-size="17" font-weight="600">Pasarela MCP</text><text x="200" y="266" font-size="14">Autoriza, calcula, oculta datos y audita</text></g>
<path d="M200 285v32m-5-6 5 6 5-6"/>
<rect x="2" y="326" width="396" height="62" rx="8" stroke-width="1"/>
<g fill="currentColor" stroke="none" text-anchor="middle"><text x="200" y="352" font-size="17" font-weight="600">Sistemas simulados</text><text x="200" y="374" font-size="14">Core, central de riesgos y mesa de servicios</text></g>
</svg>

## Dos casos de uso

**Riesgo de sobreendeudamiento.** Una analista pide evaluar a un socio. La pasarela calcula el resultado y la IA lo explica. La decisión siempre queda en manos de la analista.

![Chat donde la analista pide evaluar a un socio y ve qué herramienta se usó](/pasarela-mcp/asistente.png)

**Mesa de servicios de TI.** Un agente consulta procedimientos, tickets y el estado de los servicios. Para crear un ticket, otra persona debe aprobarlo.

![Panel donde la supervisión revisa las solicitudes pendientes](/pasarela-mcp/aprobaciones.png)

## Decisiones técnicas

- **Sin SQL libre:** la IA solo puede usar herramientas definidas de antemano, con datos de entrada validados.
- **Permisos por rol y agencia:** una analista no ve a los socios de otra agencia.
- **Datos personales ocultos:** los nombres se reducen a iniciales y los documentos se enmascaran antes de llegar a la IA.
- **Auditoría verificable:** cada llamada queda en una cadena de registros que permite detectar cambios.

![Registro de auditoría con las llamadas realizadas](/pasarela-mcp/auditoria.png)

## Tecnologías

Java 21, Spring Boot, PostgreSQL, Angular 17, Docker y MCP.

## Límites

- La IA simulada solo reconoce algunas preguntas. No demuestra cómo se comportaría un modelo real.
- Los límites de endeudamiento son ilustrativos.
- No tiene pruebas de carga ni de penetración.

La guía del repositorio explica cómo levantar la demostración con Docker y recorrerla en cinco minutos.
