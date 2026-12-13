# Pulso Abierto

## Descripción

Pulso Abierto es una aplicación web que permite
consultar las cotizaciones de Bitcoin, Ethereum
y Solana en dólares estadounidenses.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- HTML5
- CSS3
- React Router
- Fetch API
- Vitest
- Zustand
- Zod

## Funcionalidades

- Consulta de cotizaciones de criptomonedas.
- Actualización de precios.
- Búsqueda por nombre y símbolo.
- Filtrado por criptomoneda.
- Agregar y quitar favoritos.
- Filtrar criptomonedas favoritas.
- Página de detalle de cada criptomoneda.
- Navegación entre páginas.
- Manejo de errores y estados de carga.
- Diseño adaptable a dispositivos móviles.
- Persistencia de favoritos mediante localStorage.
- Manejo del estado sin resultados.
- Reintento de consultas ante errores.
- Pruebas automatizadas con Vitest.

## API utilizada

CoinGecko API.

Endpoint:

https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd

Parámetros:

- ids: bitcoin, ethereum, solana.
- vs_currencies: usd.

Ejemplo de respuesta JSON:

```json
{
  "bitcoin": { "usd": 47000 },
  "ethereum": { "usd": 1450 },
  "solana": { "usd": 58 }
}
```

## Instalación

Instalar las dependencias:

npm install

Ejecutar el proyecto:

npm run dev

Compilar el proyecto:

npm run build

## Pruebas automáticas

Ejecutar:

```bash
npx vitest run
```

Se realizaron cinco pruebas:

- Obtención correcta de criptomonedas.
- Manejo de errores de la API.
- Agregar una criptomoneda a favoritos.
- Eliminar una criptomoneda de favoritos.
- Guardar varias criptomonedas como favoritas.

Resultado: 5 pruebas superadas en 2 archivos de prueba.

## Compilación para producción

Para generar la versión productiva de la aplicación:

npm run build

Vite genera los archivos de producción en la carpeta dist.

## Vista previa de producción

Para comprobar la versión productiva de manera local:

npm run preview

## Mejora de mantenibilidad

- Problema identificado: la validación del formulario
  impedía buscar una criptomoneda mediante el selector
  cuando el campo de texto estaba vacío.
- Modificación realizada: se ajustó el esquema de
  validación de Zod en CryptoForm.tsx para permitir
  campos vacíos o textos de al menos dos caracteres.
- Beneficio: se mantiene la validación centralizada
  y se mejora la usabilidad del formulario.
- Comprobación: cinco pruebas automatizadas superadas,
  compilación exitosa y ESLint sin errores ni advertencias.

## Repositorio de GitHub

Pendiente de incorporar el enlace.

## Publicación en Vercel

Pendiente de incorporar la URL pública.

Configuración prevista:

- Framework: Vite.
- Comando de compilación: npm run build.
- Directorio de salida: dist.

## Verificación final

- Pruebas automatizadas: 5 de 5 superadas.
- Archivos de pruebas: 2 de 2 aprobados.
- Build productivo: generado correctamente.
- Preview: verificado correctamente.
- ESLint: sin errores ni advertencias.
- Despliegue en Vercel: completado correctamente.
- URL de producción: https://pulso-abierto-psi-one.vercel.app
- Fecha de verificación local: 12/12/2026.

## Autor

Camilo Muñoz.

## Proyecto educativo

Actividad 4 - Programación Web.