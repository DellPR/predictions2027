# Dell Technologies · Predictions 2027 · Sala de Imprensa LATAM

Hotsite estático e bilíngue (PT-BR / ES) com o press release, as imagens das previsões, os porta-vozes e os contatos de imprensa das Predictions 2027.

> ⚠️ **Conteúdo sob embargo até 8 de dezembro de 2026, às 4h (horário de Brasília).**
> Um repositório público no GitHub Pages fica acessível para qualquer pessoa que tenha o link, mesmo com o `noindex`. Antes de publicar, confirme com o time de TI/Segurança e com a Global Brand onde o site pode ser hospedado e se ele pode ir ao ar antes do fim do embargo.

## Estrutura

```
predictions-2027/
├── index.html                  # Página única (PT e ES)
├── css/styles.css              # Estilos – paleta Dell Brand Identity System 2026
├── js/main.js                  # Troca de idioma + contagem regressiva do embargo
├── assets/img/                 # Imagens otimizadas para a web (logos, previsões, porta-vozes)
├── downloads/
│   ├── images/                 # PNGs das 7 previsões em resolução original (o .zip é gerado no navegador)
│   ├── photos/                 # Fotos em alta resolução de John Roese e Luis Gonçalves
│   └── press-release/          # PDFs dos press releases (PT-BR e ES)
├── robots.txt                  # Bloqueia indexação
└── .nojekyll                   # Faz o GitHub Pages servir os arquivos sem processar
```

## Press releases

Os PDFs aprovados já estão em `downloads/press-release/`:

- `Dell-Technologies_Predictions-2027_Press-Release_PT-BR.pdf`: aparece na versão em português
- `Dell-Technologies_Predictions-2027_Press-Release_ES.pdf`: aparece na versão em espanhol (ES-MX & MCLA)

Para trocar um release, substitua o arquivo mantendo o mesmo nome.

## Publicar no GitHub Pages

1. Crie um repositório (ex.: `predictions-2027`).
2. Envie **todos os arquivos** deste pacote para a raiz do repositório, com o `index.html` na raiz. Nenhum arquivo passa de 25 MB, então dá para usar o navegador (*Add file → Upload files*, arrastando tudo), o GitHub Desktop ou o Git. Confira se o arquivo oculto `.nojekyll` também foi enviado: no navegador, ele pode não aparecer na seleção. Se não aparecer, crie no GitHub um arquivo vazio com esse nome. Pelo Git:
   ```bash
   git init
   git add .
   git commit -m "Predictions 2027 – sala de imprensa LATAM"
   git branch -M main
   git remote add origin https://github.com/<organizacao>/predictions-2027.git
   git push -u origin main
   ```
3. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Em 1 a 2 minutos o site fica disponível em `https://<organizacao>.github.io/predictions-2027/`.

## Idioma

- O botão **PT | ES** no topo troca o idioma da página toda (release, previsões, bios e rótulos).
- Para compartilhar um link direto em espanhol, use `?lang=es`, por exemplo `https://<organizacao>.github.io/predictions-2027/?lang=es`.
- Sem o parâmetro, o site usa a última escolha do visitante ou o idioma do navegador.

## Embargo

- A barra fixa no topo, o aviso no início da página e o rodapé mostram o embargo.
- A contagem regressiva termina em **08/12/2026 às 04:00 BRT (07:00 UTC)**. Depois disso ela some sozinha, mas os avisos de texto continuam até alguém editar o `index.html`.
- Para mudar a data, altere `EMBARGO_END` em `js/main.js` e os textos de embargo em `index.html`.

## Como editar textos

Cada texto aparece duas vezes no `index.html`: dentro de `<span class="pt">` (português) e de `<span class="es">` (espanhol). Edite os dois.

## Marca

- Cores: Dell Blue `#0672CB`, Midnight `#0D2155`, Ocean `#00468B` e os neutros Cosmos, Raven, Mist, Quartz e Titanium.
- Fonte: Roboto, com Arial como alternativa.
- O Dell Blue não é usado em botões de ação, por regra de acessibilidade do guideline.
- Antes de publicar, envie o site para aprovação da Global Brand pelo Adobe Workfront.
