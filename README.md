# MS Policarbonato

Fundação técnica para o site institucional da MS Policarbonato. As sete páginas são provisórias e usam HTML, CSS e JavaScript nativos.

## Desenvolvimento local

Abra `index.html` no navegador. Para servir apenas os arquivos publicáveis, monte a pasta conforme a seção Publicação futura e execute nela `python -m http.server 8000 --bind 127.0.0.1`.

## Estrutura

- `index.html` e `pages/` contêm as sete páginas institucionais.
- `assets/css/` reúne tokens, estilos de base, componentes e folhas específicas.
- `assets/js/` inicializa o menu sem dependências externas.
- `assets/img/` e `assets/videos/` reservam espaço para mídias aprovadas.
- `materiais-cliente/` contém o acervo privado e está excluído do Git. Os originais ficam em `originais/fotos/` e `originais/videos/`.

Ao mudar uma rota, atualize as sete listas de navegação na mesma ordem e mantenha um único `aria-current="page"` por página.

O breakpoint de `48rem` é definido em `components.css`. O script lê o modo de navegação do CSS na inicialização e no redimensionamento. Sem JavaScript, os links ficam visíveis. O menu móvel abre no fluxo da página e usa a rolagem normal.

## Publicação futura

Monte a pasta de publicação com `index.html`, `pages/` e os subdiretórios `assets/css/`, `assets/js/`, `assets/img/`, `assets/icons/` e `assets/videos/`. Use essa lista explícita também ao publicar a partir do sistema de arquivos. A pasta `assets/assets_materiais/` guarda os originais de preparação e, assim como `materiais-cliente/`, está excluída do Git e da lista de publicação. Os cards usam as versões otimizadas em `assets/img/produtos/`.
