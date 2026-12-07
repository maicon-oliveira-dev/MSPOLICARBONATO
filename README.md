# MS Policarbonato

Site institucional para apresentar policarbonato, ACM, acrílicos e suprimentos, além de exemplos de aplicação em projetos de arquitetura, construção e comunicação visual.

**Versão de testes visuais:** candidata à V0.3.0, em validação local. A versão disponível no [GitHub Pages](https://maicon-oliveira-dev.github.io/MSPOLICARBONATO/) pode ser anterior a esta implementação.

## Páginas

| Página | Arquivo | Conteúdo |
|---|---|---|
| Início | `index.html` | Apresentação institucional e acesso às demais áreas |
| Produtos | `pages/produtos.html` | Quatro categorias de materiais e navegação por âncoras |
| Aplicações | `pages/aplicacoes.html` | Galeria de 13 fotografias, filtros e visualizador ampliado |
| Projetos | `pages/projetos.html` | Soluções construtivas e orientação para escolha dos materiais |
| Sobre Nós | `pages/sobre.html` | Apresentação institucional e áreas de atuação |
| Contato | `pages/contato.html` | Instagram institucional e fotografia da fachada |

## Desenvolvimento local

O site usa HTML5, CSS modularizado e JavaScript Vanilla, sem etapa de build. Para testar caminhos no mesmo subdiretório usado pelo GitHub Pages, sirva o diretório pai do checkout com Python.

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory ..
```

Abra a pasta do checkout em `http://127.0.0.1:8000/`. Se a pasta se chamar `MSPOLICARBONATO`, use `http://127.0.0.1:8000/MSPOLICARBONATO/`.

```text
index.html           Homepage
pages/               Páginas internas
assets/css/          Tokens, base, componentes e estilos por página
assets/js/           Menu, inicialização e galeria de Aplicações
assets/img/          Mídias usadas pela interface
assets/icons/        Ícones SVG locais
assets/videos/       Espaço para vídeos aprovados
```

O menu muda a partir de `48rem`. O cabeçalho permanece no topo e se compacta após rolar. A galeria usa miniaturas WebP e solicita ampliações sob demanda. Sem JavaScript, a navegação e os links diretos para as fotos continuam disponíveis. As páginas respeitam a preferência por movimento reduzido.

## Publicação e pendências

O GitHub Pages serve o site em `/MSPOLICARBONATO/`. Use caminhos relativos e preserve a capitalização dos arquivos.

A publicação da candidata a V0.3.0 depende da autorização pública das fotografias usadas em Aplicações, Projetos, Sobre Nós e Contato, inclusive do número visível no letreiro da fachada. Os JPEGs e vídeos originais do cliente e os materiais de preparação são privados. Mantenha relatórios, capturas e inventários de teste fora do repositório.

Também permanecem pendentes a confirmação de endereço, WhatsApp e demais canais comerciais, eventual integração com Google Maps, favicon, canonical, Open Graph, revisão geral de SEO e testes em dispositivos físicos.
