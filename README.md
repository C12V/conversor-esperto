# Conversor Esperto

Aplicativo web estático em portugues que combina barra de busca em linguagem natural com conversores de culinaria, medidas, temperatura, consumo de combustivel, tamanhos de roupas/calcados e regra de tres simples.

## Funcionalidades

- Parser em linguagem natural PT-BR (por exemplo, `250g farinha em xicaras` ou `380F em C`).
- Culinaria com densidades de 20 ingredientes comuns.
- Comprimento, peso e volume.
- Temperatura (Celsius, Fahrenheit e Kelvin).
- Consumo de combustivel (`km/l`, `l/100km` e `mpg`).
- Tabela de equivalência de tamanhos (`BR`, `US` e `EU`).
- Calculadora de regra de tres simples.
- Histórico recente clicavel e favoritos salvos no `localStorage`.

## Execução local

Abra `index.html` no navegador ou sirva a pasta localmente:

```bash
python3 -m http.server 8000
```

## Publicacao na Vercel e GitHub Pages

Não exige build nem dependências externas. Na Vercel, importe o repositório como site estático: os headers de seguranca (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP e CORP) já estao configurados em `vercel.json`. No GitHub Pages, publique a branch principal na raiz.

## Verificação

```bash
python3 tests/verify.py
```

## Licença

MIT - 2026 Carlos.
