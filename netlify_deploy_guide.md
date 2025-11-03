# Guía para Desplegar tu Sitio Web en Netlify

## Método 1: Arrastrar y Soltar (Más Simple)

### Pasos:
1. **Preparar los archivos**
   ```bash
   # En tu proyecto, ejecutar:
   npm run build
   # Esto creará una carpeta 'dist' o 'build'
   ```

2. **Crear cuenta en Netlify**
   - Ve a [netlify.com](https://netlify.com)
   - Regístrate con GitHub, GitLab o email

3. **Desplegar**
   - En el dashboard de Netlify, busca "Sites"
   - Arrastra y suelta la carpeta `dist` (o la carpeta que contenga `index.html`)
   - Netlify asignará automáticamente un nombre aleatorio como `astonishing-site-123456`
   - ¡Tu sitio estará online en segundos!

4. **Personalizar nombre (opcional)**
   - Ve a "Site settings" > "Change site name"
   - Cambia el nombre a algo como `silvino-guitar-teacher`

## Método 2: Conectar con Git (Recomendado para actualizaciones)

### Pasos:
1. **Subir código a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tu-usuario/tu-repositorio.git
   git push -u origin main
   ```

2. **Conectar Netlify con GitHub**
   - En Netlify: "Add new site" > "Import from Git"
   - Conecta tu cuenta de GitHub
   - Selecciona el repositorio
   - Configura build settings:
     - Build command: `npm run build` (o el comando que uses)
     - Publish directory: `dist` (o `build`)
   - Click "Deploy site"

3. **Configurar dominio personalizado (opcional)**
   - Ve a "Domain settings"
   - Si tienes un dominio, configúralo aquí
   - Si no, puedes usar el subdominio gratuito de Netlify

## Método 3: Netlify CLI

### Instalación:
```bash
npm install -g netlify-cli
netlify login
```

### Despliegue:
```bash
# En la carpeta del proyecto
netlify deploy --prod
```

## Configuraciones Importantes

### Para Single Page Applications (SPA):
Crear archivo `_redirects` en `public/` o `dist/`:
```
/*    /index.html   200
```

### Para aplicaciones React/Vue:
Asegúrate de que el `package.json` tenga:
```json
{
  "scripts": {
    "build": "npm run build",
    "deploy": "netlify deploy --prod --dir=dist"
  }
}
```

## Ventajas de Netlify:
- ✅ SSL automático (HTTPS)
- ✅ CDN global
- ✅ Formularios de contacto sin backend
- ✅ Funciones serverless
- ✅ Builds automáticos con Git
- ✅ Dominios personalizados gratuitos
- ✅ Fácil gestión de versiones

## Tu sitio actual está en:
- URL actual: https://3ndezvt4oqvr.space.minimax.io
- Archivos listos para Netlify están en la carpeta del proyecto

## Próximos pasos recomendados:
1. Construir el proyecto (`npm run build`)
2. Arrastrar carpeta `dist` a Netlify
3. Conectar con GitHub para futuras actualizaciones
4. Configurar dominio personalizado (si tienes)