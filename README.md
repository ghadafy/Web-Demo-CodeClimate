
# Quality Web Demo (HTML/CSS/JS) — CodeClimate

Aplicación **web visual** para practicar **mantenibilidad, duplicación y cobertura** con CodeClimate.

## ▶️ Visual
- Ejecuta `npm run serve` y abre `http://localhost:8080` (o abre `public/index.html` directamente).

## 🧪 Pruebas + Cobertura
```bash
npm install
npm test
```
Genera `coverage/lcov.info` para subir a CodeClimate.

## ☁️ CodeClimate (Maintainability + Coverage en CI)
1. Conecta el repositorio en https://codeclimate.com
2. Copia tu `Test Reporter ID`.
3. En GitHub → *Settings* → *Secrets and variables* → *Actions*:
   - **Name**: `CC_TEST_REPORTER_ID`
   - **Value**: pega el ID
4. Workflow en `.github/workflows/ci.yml` envía cobertura a CodeClimate en cada push.

## 🧭 Qué refactorizar (para mejorar métricas)
- En `public/app.js`, unifica `addTaskComplex` y `addTaskQuick` (duplicación).
- Simplifica validaciones dentro de `addTaskComplex` (complejidad).
- Mantén funciones pequeñas y con responsabilidad única.

¡Mide antes y después en CodeClimate!
