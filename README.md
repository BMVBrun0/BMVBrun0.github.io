# Template de portfólio pessoal

Template em HTML, CSS e JavaScript para criar um portfólio com a sua identidade, conteúdo e projetos. Este repositório também é usado como [portfólio de Bruno Getten Triches](https://bmvbrun0.github.io/); os dados, a paleta e as imagens atuais são um exemplo de personalização.

A Home apresenta o perfil e os projetos. A Biblioteca reúne projetos e credenciais, a Carreira detalha a trajetória e Recomendações reúne as cartas. O site é estático e pode ser hospedado no GitHub Pages.

## Rodar localmente

Clone o repositório ou baixe o ZIP. Na pasta do projeto, execute:

```sh
python3 -m http.server 5500
```

Abra [localhost:5500](http://localhost:5500/). Também é possível usar a extensão **Live Server** do VS Code. Use um servidor local para carregar os arquivos de idioma.

## Transformar o template no seu portfólio

1. Em `assets/js/data.js`, configure `siteUrl`, `profile`, `branding`, `theme.colors`, contatos, redes sociais e currículos.
2. Substitua os textos e os catálogos nos arquivos de idioma. Mantenha os mesmos IDs nos idiomas que decidir oferecer.
3. Adicione suas imagens e documentos em `assets/img/` e `assets/docs/` e ajuste os caminhos na configuração.
4. Escolha as seções e os efeitos em `features`, usando `1` para ativar e `0` para desativar.
5. Revise os títulos, descrições, autoria, dados estruturados e textos de fallback nos HTMLs de origem. Eles também ficam disponíveis antes do JavaScript carregar e para serviços de busca.
6. Configure seu analytics ou deixe os identificadores vazios. Gere as páginas e valide antes de publicar.

### Onde personalizar

| Conteúdo ou comportamento | Arquivo / configuração |
| --- | --- |
| URL pública, nome e identificador | `assets/js/data.js` → `siteUrl`, `profile` |
| Logo, favicon, preview e foto de apresentação | `data.js` → `branding` |
| Paleta da interface | `data.js` → `theme.colors` |
| Seções e recursos opcionais | `data.js` → `features` |
| Redes sociais e contatos | `data.js` → `socialLinks`, `contactLinks` |
| PDFs dos currículos por idioma | `data.js` → `cvByLocale` |
| Idiomas oferecidos e idioma padrão | `data.js` → `locales`, `defaultLocale`, `localeFiles`, `languageOptions` |
| Textos, projetos, formação, certificados e traduções | `assets/languages/{pt-BR,en,es}.json` |
| Pessoas, perfis e arquivos das recomendações | `assets/js/recommendations-data.js` |
| Imagens e documentos | `assets/img/`, `assets/docs/` |
| Estrutura e metadados da Home | `index.html` |
| Estrutura e metadados das páginas internas | `library.html`, `resume.html`, `recommendations.html` |

A personalização habitual fica nesses arquivos. `main.js` e os outros controladores consomem a configuração; altere-os quando quiser mudar a lógica ou adicionar funcionalidades.

## Marca e cores

Os nomes dos assets descrevem sua função, independentemente da pessoa ou da paleta:

| Asset em `assets/img/brand/` | Finalidade |
| --- | --- |
| `logo-light.svg` | Logo para fundos escuros, usada na configuração atual. |
| `logo-dark.svg` | Alternativa para fundos claros. Não é selecionada automaticamente. |
| `logo-mark.svg` | Símbolo sem o nome ou as iniciais. |
| `social-preview.jpg` | Imagem de compartilhamento, em 1200 × 630. |
| `social-preview.svg` | Fonte vetorial editável do preview fornecido como exemplo. |

Troque os arquivos por versões da sua marca ou mude os caminhos em `branding`. Os SVGs de exemplo mantêm faces, degradês e letras editáveis. PNG e WebP também podem ser usados como logo. O favicon é configurado em `branding.favicon`; o exemplo inclui `favicon.svg` e um `favicon.ico` de compatibilidade.

A paleta em `theme.colors` controla a interface, não recolore automaticamente os arquivos da logo ou do preview:

| Chave | Uso |
| --- | --- |
| `background`, `backgroundSoft`, `backgroundEnd` | Fundo principal, superfícies e final do gradiente. |
| `text`, `muted` | Texto principal e secundário. |
| `accent`, `accentSecondary`, `accentTertiary` | Botões, detalhes, realces e cores da rede de fundo. |

As opções de paleta do LAB ficam em `experience.themePresets`. Ao criar sua identidade, revise também essas opções. Com `persistPlayground: 1`, escolhas do LAB ficam salvas no navegador; use a restauração do LAB para conferir novamente a configuração padrão.

## Flags de funcionalidades

Em `features`, preserve as chaves e use `1` ou `0`. Por exemplo, `projectsCarousel: 0` troca o carrossel de projetos da Home pela grade.

| Flag | O que controla |
| --- | --- |
| `languageSwitcher` | Seletor de idioma no cabeçalho. |
| `hero`, `about`, `experience`, `services`, `projects`, `certificates`, `contact` | Visibilidade dos respectivos blocos na Home. Desativar um bloco não remove as rotas da Biblioteca ou da Carreira. |
| `education`, `socialLinks`, `footer` | Formação na Home, redes na abertura e itens de copyright e volta ao topo do rodapé da Home. |
| `projectsCarousel`, `certificatesCarousel` | Carrossel (`1`) ou grade (`0`) na Home. |
| `projectLinks` | Links externos dos projetos na Home e nos detalhes. Na Carreira, também afeta a seleção de projetos em destaque. |
| `profileExplorer` | Painel de abas dentro de Sobre. Com o painel ativo, `impact` e `recruiter` controlam seus resultados e atalhos. |
| `experienceLab` | Botão LAB para experimentar opções visuais. |
| `themePlayground` | Controles de paleta do LAB. |
| `interactiveCanvas` | Efeito 2D adicional da abertura. |
| `physicsShowcase` | Animação de partículas formada a partir da sua logo. |
| `spaceNetwork` | Rede de fundo compartilhada pela Home, páginas internas e detalhes dos projetos. |
| `ambientDepth` | Tratamento visual de profundidade nas seções da Home. |
| `microInteractions` | Interações em cards e botões. |
| `particleField` | Campo 3D adicional de partículas na Home. Desativado por padrão para reduzir efeitos sobrepostos. |
| `workProfile` | Chave legada, sem seção correspondente na versão atual. |

Em `carousel`, `autoplay: 1` ativa o avanço automático e `intervalMs` define o intervalo em milissegundos. Movimento reduzido desativa o avanço automático.

## Projetos e galerias

Use o mesmo `id` para um projeto em todos os idiomas. Ele identifica sua rota e a configuração em `projectLinks`. Mantenha o ID ao trocar textos ou imagens para conservar links já compartilhados.

- Conteúdo, categoria, tecnologias e capa ficam em `projects` nos arquivos de idioma. `hidden: true` oculta um projeto do catálogo gerado.
- Para trocar a capa, altere `image`. Se houver uma galeria em `data.js` → `projectGalleries`, atualize também sua chave, que corresponde ao caminho da capa.
- `projectGalleries` define as imagens adicionais. Os detalhes apresentam carrossel, miniaturas e ampliação; uma única imagem dispensa os controles de navegação.
- O botão de acesso externo depende de `features.projectLinks: 1` e de `projectLinks[id]` com `enabled: 1` e uma URL HTTP ou HTTPS. Use `enabled: 0` para omitir esse botão.

## Animações e desempenho

Os ajustes ficam em `data.js` → `experience`. `motionStrength` controla a intensidade dos efeitos da Home; `dockPosition` posiciona o LAB e `persistPlayground` permite salvar as preferências locais.

### Rede de fundo

`experience.spaceNetwork` configura a rede 2D compartilhada. Para removê-la de todas as páginas, use `features.spaceNetwork: 0`.

| Opção | O que ajustar |
| --- | --- |
| `nodesDesktop`, `nodesMobile` | Quantidade de pontos. `0` remove os pontos nessa faixa de tela. |
| `connectionDistanceDesktop`, `connectionDistanceMobile` | Distância máxima entre pontos conectados, em pixels CSS. |
| `drift` | Amplitude do movimento, em pixels CSS. `0` mantém os pontos parados. |
| `lineOpacity`, `pointOpacity` | Opacidade de linhas e pontos, de `0` a `1`. |
| `fpsDesktop`, `fpsMobile` | Limite de atualizações por segundo, de `1` a `60`. |
| `maxDevicePixelRatio` | Limite de resolução do canvas. Valores maiores custam mais processamento. |

A rede pausa com a aba oculta e usa uma composição estática com movimento reduzido ou economia de dados.

### Logo de partículas

`experience.physicsShowcase` funciona com a logo configurada em `branding.logo`. Para uma imagem diferente apenas na animação, preencha `logoTexture`. Prefira uma imagem com fundo transparente e pouco espaço vazio ao redor da marca.

| Opção | O que ajustar |
| --- | --- |
| `displayMode` | `replace` mostra a composição de partículas, `blend` combina com a imagem original e `static` mantém a imagem original. |
| `coreOpacityDesktop`, `coreOpacityMobile` | Opacidade da base contínua **dentro da composição de partículas**: `0` remove essa base; `1` a deixa opaca. É independente da física e da imagem original no modo `blend`. |
| `particleOpacity`, `pointSizeDesktop`, `pointSizeMobile` | Visibilidade e tamanho dos pontos. |
| `particlesDesktop`, `particlesMobile` | Quantidade de partículas da logo. |
| `idleWave` | Amplitude da ondulação em repouso; `0` desativa a ondulação. |
| `tiltAmountX`, `tiltAmountY`, `tiltAmountZ` | Amplitude da rotação nos três eixos. |
| `interactionRadius`, `pointerForce`, `pulseForce` | Alcance do mouse, força de afastamento e impulso do clique. |
| `attraction`, `damping` | Retorno à forma e retenção da velocidade dos pontos. |
| `maxDisplacement` | Limite de afastamento para preservar a leitura da marca. |
| `sampleResolution`, `maxDevicePixelRatio` | Resolução de amostragem e renderização. Aumentar esses valores eleva o custo da animação. |

A base fica mais transparente durante a interação e volta à opacidade configurada depois. A simulação pausa fora da tela e com a aba oculta. Na inicialização atual, WebGL é reservado a telas a partir de 760 px com ponteiro preciso, sem movimento reduzido ou economia de dados; os parâmetros mobile ficam disponíveis para quem adaptar essa política. Em dispositivos não elegíveis, a imagem da marca continua sendo exibida conforme o layout responsivo.

## Gerar e publicar

Após editar os arquivos de origem, a configuração ou o catálogo de projetos, execute com Node.js:

```sh
node scripts/generate-pages.cjs
node --test
node scripts/generate-pages.cjs --check
```

O gerador aplica a URL pública, a logo do cabeçalho/apresentação, o favicon e o preview de compartilhamento definidos em `data.js`, sincroniza o cabeçalho e gera o sitemap e as páginas em `biblioteca/`, `carreira/`, `recomendacoes/` e `projetos/`. Assim, a marca configurada também aparece no HTML entregue aos serviços de compartilhamento, sem depender do JavaScript do navegador.

Edite os HTMLs de origem, não apenas as páginas geradas. Inclua os arquivos gerados ao publicar. Se remover um projeto, remova também a pasta gerada da rota correspondente.

Configure `siteUrl` com a URL pública completa, incluindo a subpasta quando houver, por exemplo `https://seu-usuario.github.io/seu-portfolio/`. No GitHub Pages, selecione a branch e a pasta raiz como origem. Substitua os identificadores em `analytics` pelos seus ou deixe-os vazios; o analytics fica desativado em prévias locais.

Antes de publicar sua versão, confira todos os idiomas oferecidos, os links de contato, downloads, metadados e arquivos pessoais. Currículos, fotos, cartas e a identidade de exemplo devem ser substituídos pelo seu próprio conteúdo. Se trocar o preview, use um novo nome de arquivo ou atualize o cache no serviço de compartilhamento.
