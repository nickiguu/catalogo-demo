# Vitro · Demonstração interativa de catálogos digitais

Site estático que apresenta o catálogo digital da Vitro como uma **demonstração ao vivo**:
o visitante escolhe o segmento do negócio e o catálogo se transforma (produtos, categorias,
opções de compra e identidade visual). Busca, filtros, ficha do produto, sacola e o envio do
pedido pelo WhatsApp funcionam — o envio é **simulado** e nada é enviado.

Todas as lojas, produtos, preços e contatos são **fictícios**.

## Onde mexer

| O quê | Arquivo |
|---|---|
| Número do WhatsApp comercial e mensagens dos botões | `assets/js/config.js` |
| Domínio exibido na página | `assets/js/config.js` (`domain`) |
| Dados de cada loja de exemplo | `assets/js/data/segments/<segmento>.js` |
| Lista de segmentos exibidos | `assets/js/data/segments/index.js` |
| Ilustrações dos produtos | `assets/js/art/base.js` e `assets/js/art/extra.js` |
| Visual do site / do catálogo | `assets/css/site.css` / `assets/css/catalog.css` |

### Adicionar um segmento novo
1. Copie um arquivo de `assets/js/data/segments/` (ex.: `moda.js`) com outro nome.
2. Ajuste loja, tema (`theme`), layout (`layout.card`: `portrait`, `square`, `wide`, `landscape`, `compact` ou `list`; `layout.hero`: `editorial`, `spotlight`, `bold`, `centered`, `promo`, `split` ou `utility`), categorias e produtos.
3. Importe-o em `assets/js/data/segments/index.js` e inclua na lista. Pronto.

## Rodar localmente

Sem build e sem dependências. Qualquer servidor estático serve:

```powershell
python -m http.server 5180
```

Abra http://localhost:5180. (Abrir o `index.html` direto pelo arquivo não funciona, pois usa módulos JavaScript.)

## Publicação

Publicado pelo GitHub Pages a partir da branch `main` (pasta raiz).
Para usar um domínio próprio, veja a seção abaixo.

### Domínio próprio (ex.: meusite.com.br)
1. Registre o domínio (Registro.br, para `.com.br`).
2. No DNS do domínio, crie: `CNAME www → <usuario>.github.io` e, para o domínio sem `www`, registros `A` apontando para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`.
3. No GitHub: *Settings → Pages → Custom domain*, informe o domínio e ative *Enforce HTTPS* quando liberar.
