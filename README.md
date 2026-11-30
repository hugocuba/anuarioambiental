# Anuário de Pesquisas Ambientais da Etec de Caraguatatuba

Site de publicação anual dos trabalhos de conclusão de curso do Ensino Médio Integrado ao Técnico em Meio Ambiente da Etec de Caraguatatuba. Feito com Jekyll e preparado para GitHub Pages, gera páginas de edição e artigo a partir de arquivos Markdown; não há sistema de submissão, contas de usuário ou gestão de pareceres.

## Personalização

1. A configuração atual usa o repositório `hugocuba/anuarioambiental` com o domínio próprio `https://anuarioambientaletec.com.br` (`baseurl: ""` e arquivo `CNAME`). Se precisar publicar sob um subcaminho do GitHub Pages sem domínio próprio, ajuste `url` e `baseurl` em `_config.yml`.
2. Atualize a apresentação, a equipe e as políticas editoriais em `sobre.md`.
3. Crie um arquivo Markdown por edição em `_editions/`, usando `_templates/edicao.md` como referência. Cada edição precisa de `year` e `permalink`.
4. Crie um arquivo Markdown por artigo em `_articles/`, usando `_templates/artigo.md` como referência. Informe `edition_year` para associá-lo à edição correspondente e `order` para definir sua posição no sumário. Os campos `authors`, `affiliations`, `abstract`, `keywords`, `doi`, `pdf`, `published` (data de publicação do artigo) e `citation` (referência formatada para citação) são opcionais. Omita os campos não utilizados ou deixe `doi`, `pdf` e `citation` como strings vazias.
5. Coloque os PDFs em `<ano>/arquivos/` (por exemplo, `2026/arquivos/titulo-do-artigo.pdf`) e preencha o campo `pdf` com o caminho a partir da raiz do site. A página do artigo exibe o resumo e as referências informadas nos metadados; o texto completo fica disponível no PDF, não no corpo Markdown. O botão de download aparece apenas quando `pdf` está preenchido. Publique apenas arquivos para os quais a publicação tenha autorização de distribuição.

O nome dos diretórios de coleção deve permanecer exatamente `_editions` e `_articles`, conforme declarado em `_config.yml`. Use permalinks exclusivos, por exemplo `/2026/` para a edição e `/2026/1/` para o primeiro artigo (evite renumerar um artigo já publicado para não quebrar citações).

## Publicação no GitHub Pages

Quando o repositório `hugocuba/anuarioambiental` estiver criado e o projeto publicado na branch `main`, o workflow `.github/workflows/pages.yml` compilará e publicará o site a cada push. No repositório, abra **Settings → Pages** e selecione **GitHub Actions** como origem de publicação. Para usar outra branch, ajuste o gatilho `push` no workflow.

Para testar localmente, instale Ruby e Bundler, execute `bundle install` e depois `bundle exec jekyll serve`. A prévia fica disponível em `http://localhost:4000`.
