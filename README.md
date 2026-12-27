# Conversor Esperto

Aplicativo web estatico em portugues que combina barra de busca em linguagem natural com conversores de culinaria, medidas, temperatura, consumo de combustivel, tamanhos de roupas/calcados e regra de tres simples.

## Funcionalidades

- Parser em linguagem natural PT-BR (por exemplo, `250g farinha em xicaras` ou `380F em C`).
- Culinaria com densidades de 20 ingredientes comuns.
- Comprimento, peso e volume.
- Temperatura (Celsius, Fahrenheit e Kelvin).
- Consumo de combustivel (`km/l`, `l/100km` e `mpg`).
- Tabela de equivalencia de tamanhos (`BR`, `US` e `EU`).
- Calculadora de regra de tres simples.
- Historico recente clicavel e favoritos salvos no `localStorage`.

## Execucao local

Abra `index.html` no navegador ou sirva a pasta localmente:

```bash
python3 -m http.server 8000
```

## Publicacao na Vercel e GitHub Pages

Nao exige build nem dependencias externas. Na Vercel, importe o repositorio como site estatico: os headers de seguranca (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP e CORP) ja estao configurados em `vercel.json`. No GitHub Pages, publique a branch principal na raiz.

## Verificacao

```bash
python3 tests/verify.py
```

## Licenca

MIT - 2026 Carlos.
