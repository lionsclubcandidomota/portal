# Portal Lions — versão pública para GitHub Pages

Esta edição foi separada da aplicação interna e contém somente o conteúdo destinado a visitantes.

## Páginas disponíveis

- Início
- Aniversários
- Dirigentes e histórico dos Anos Leonísticos
- Agenda (eventos e reuniões)
- Avisos

## O que foi removido

Não fazem parte desta versão: autenticação, usuários e permissões, área administrativa, configurações internas, tesouraria, mensalidades, mútuas, grupos familiares, anexos financeiros, auditoria, recuperação, importação/exportação e sincronização administrativa com GitHub.

O arquivo `data/dados.json` também foi reduzido a uma estrutura pública. Nos aniversários não são publicados número do associado nem ano de nascimento; somente nome, dia/mês e foto pública.

## Publicação

O workflow `.github/workflows/pages.yml` continua publicando automaticamente no GitHub Pages quando houver `push` na branch `main`.

## Validação local

```bash
npm test
```


## Revisão 1.0.1

- Corrigida a renderização dos ícones SVG de navegação e ações.
- Mantida a validação automática para impedir referências a ícones inexistentes.


## Revisão 1.0.2

- Aniversariantes do mês agora são ordenados com os próximos aniversários primeiro.
- Aniversários que já ocorreram no mês aparecem depois, do mais recente para o mais antigo.
- Para datas já passadas, o indicador mostra `Ontem` ou `Há X dias`, evitando exibir o próximo ano como se fosse a ordenação atual.





## Revisão 1.1.7 — Correção fina do banner mobile

- corrigida a proporção do banner em celulares de 360–430 px;
- removida a reserva lateral excessiva que estreitava o conteúdo do hero;
- logo passa a funcionar como elemento compacto no canto superior, sem aumentar a altura do banner;
- chips deixam de empilhar em telas estreitas e são ocultados quando passam a competir com o conteúdo principal;
- botões do banner recuperam a largura útil completa no celular;
- comportamento de 360 px, 390 px, 430 px e até 720 px consolidado em regras finais de responsividade.

## Revisão 1.1.6 — Consolidação visual e refatoração leve

- revisão estética geral da tela inicial e dos componentes compartilhados em desktop e mobile;
- KPIs ganharam contexto mais claro, cards do dashboard receberam hierarquia visual mais consistente e a agenda diferencia melhor itens anteriores;
- JavaScript foi separado em módulos de núcleo, modelo, shell, compartilhamento de aniversário e views, reduzindo acoplamento e facilitando manutenção;
- CSS foi reorganizado em base, páginas, responsividade e refinamentos, mantendo uma folha de compatibilidade para usos antigos;
- navegação dinâmica passou a usar delegação central de eventos, evitando múltiplos listeners a cada renderização;
- validação automatizada foi ampliada para verificar todos os módulos JS e arquivos CSS;
- o workflow do GitHub Pages agora executa a validação pública antes de publicar, evitando deploy de uma versão estruturalmente inválida;
- adicionado suporte explícito a `prefers-reduced-motion` e pequenos refinamentos de foco/acessibilidade;
- publicação continua 100% estática, sem framework, build ou dependências adicionais.

## Revisão 1.1.5 — Banner mais atraente

- banner principal redesenhado com composição visual mais rica e institucional;
- inclusão de chips visuais e elementos flutuantes para destacar agenda, aniversários e comunicados;
- área do logo passou a atuar como peça central da arte, sem perder legibilidade no mobile;
- refinado o equilíbrio visual do hero no desktop e no celular, sem alterar a lógica do portal.

## Revisão 1.1.4 — Polimento premium

- acabamento final de UI/UX com microinterações e transições mais naturais no desktop;
- removido o selo redundante “Público” da barra superior;
- sidebar recolhida ganhou transição e dicas de navegação pelos ícones;
- banner foi refinado para manter o logo como elemento gráfico também no celular, sem ocupar espaço útil;
- removidos indicadores redundantes do banner, preservando os KPIs logo abaixo;
- tabela de aniversários no desktop ficou mais limpa, unificando situação e ação e eliminando coluna vazia;
- histórico de avisos identifica claramente itens como “Encerrado”;
- navegação inferior mobile, cards, estados de foco/hover e telas muito estreitas receberam ajustes finais de consistência.

## Revisão 1.1.3 — Acabamento visual desktop + mobile

- segunda passagem visual com refinamento simultâneo para desktop e celular;
- banner inicial ficou mais institucional, com composição mais rica, destaques rápidos e melhor hierarquia;
- barra superior, cards, listas e seções receberam acabamento visual mais consistente e moderno;
- melhorias adicionais de densidade, leitura e toques no mobile, sem esquecer o desktop;
- tela de avisos ganhou melhor apresentação do resumo e o histórico abre automaticamente quando não houver avisos ativos.

## Revisão 1.1.2 — Ajustes de desktop e avisos

- botão do menu lateral passou a funcionar também no desktop, com recolhimento/expansão da sidebar;
- sidebar ficou menos redundante, removendo o rótulo “Portal público” e substituindo o rodapé por uma mensagem institucional;
- banner inicial foi redesenhado com composição visual mais atraente usando o logo do Lions;
- selo lateral do banner deixou de repetir o nome completo do clube, priorizando uma mensagem institucional;
- página de Avisos agora separa “Avisos atuais” e “Histórico de avisos”, semelhante ao comportamento da Agenda;
- dashboard passou a mostrar comunicados recentes mesmo quando não houver aviso ativo no momento.

## Revisão 1.1.1 — Refinamento mobile

- cartões de aniversários compactados no celular;
- removida a data redundante de “Próxima data”;
- filtro de aniversários reorganizado para ocupar menos altura;
- nomes longos e selos de situação passam a se adaptar melhor a telas estreitas;
- dashboard mobile ganhou maior densidade, legibilidade e menos rolagem;
- navegação inferior passou a funcionar como barra ancorada, menos intrusiva sobre o conteúdo.

## Revisão 1.1.0 — Refatoração visual e responsiva

- Design system revisado com tipografia, espaçamentos, superfícies, bordas, sombras e estados consistentes.
- Início reorganizado com hero mais moderno, atalhos e três indicadores de acesso rápido.
- Sidebar e barra superior refinadas no desktop.
- Navegação inferior redesenhada para uso confortável em celulares, respeitando área segura do aparelho.
- Aniversários passam a usar cards dedicados no mobile, mantendo tabela no desktop.
- Agenda, calendário, dirigentes, avisos e modal receberam melhorias de hierarquia, leitura e áreas de toque.
- Modo escuro atualizado para manter contraste e consistência com a nova interface.
- Modal agora preserva e devolve o foco ao elemento de origem, melhorando a navegação por teclado.
- Mantida a estrutura pública de dados e a validação de privacidade existente.

## Revisão 1.1.12 — Consolidação visual premium

- refinamento final da identidade azul-marinho + dourado em banner, menus, cards e botões;
- removidos os chips redundantes do banner para dar mais protagonismo à marca e ao selo **“Nós Servimos”**;
- KPIs e cards ganharam detalhes sutis da nova paleta, sem escurecer a área de conteúdo;
- navegação mobile foi harmonizada com a sidebar e revisada para legibilidade e contraste;
- conferência visual específica em desktop e celular antes do fechamento da versão.

## Revisão 1.1.11 — Banner premium e nova paleta dos menus

- banner reformulado inspirado em uma estética mais premium, impactante e limpa;
- removido o texto descritivo longo do hero, priorizando composição visual e ações;
- logo do Lions ficou maior, com selo em destaque e marca d’água de fundo;
- slogan do banner mantido em português: **“Nós Servimos”**;
- menus lateral e mobile receberam uma paleta mais nobre, alinhada ao novo banner.

## Revisão 1.1.10 — Banner impactante e correção do rodapé

- banner inicial redesenhado para um visual mais impactante, mantendo a linha moderna e limpa;
- logo do Lions ficou maior e mais presente, com composição em destaque e marca d’água de fundo;
- substituído o texto em inglês por **“Nós Servimos”**;
- correção do aparecimento indevido de atalhos no rodapé do desktop, com reforço das regras da navegação mobile;
- revisão específica para manter o novo banner equilibrado também no celular.


## Revisão 1.1.15 — QA visual final e consolidação

- revisão final de consistência visual entre Início, Aniversários, Dirigentes, Agenda e Avisos;
- Aniversários passou a usar o mesmo banner premium das demais telas e ganhou barra de pesquisa separada;
- corrigido o seletor de Ano Leonístico em Dirigentes para não perder funcionalidade/acessibilidade no mobile quando houver histórico;
- refinados estados de foco, cards, modais e detalhes de contraste para manter a identidade azul + dourado;
- limpos fragmentos residuais de comentários dos CSS modularizados e validado o parsing das folhas de estilo;
- validação estrutural final mantida antes do deploy.

## Revisão 1.1.14 — Agenda e Avisos no padrão da home

- telas de Agenda e Avisos alinhadas ao mesmo padrão visual premium do Início e de Dirigentes;
- banners das duas páginas agora usam marca d’água do logo, selo “Nós Servimos” e a mesma linguagem azul + dourado;
- Agenda ganhou um cabeçalho institucional e barra de visualização mais refinada;
- Avisos ganhou cabeçalho no mesmo estilo e melhor coerência com os cartões internos;
- revisão aplicada também para o mobile.

## Revisão 1.1.13 — Dirigentes no estilo da home

- tela de Dirigentes ganhou o mesmo padrão visual premium do Início;
- banner da diretoria agora usa composição semelhante à home, com marca d’água do logo e selo “Nós Servimos”;
- seletor de Ano Leonístico foi integrado ao próprio banner;
- cards dos dirigentes receberam refinamento visual para combinar com o novo cabeçalho.



## Revisão 1.1.16 — Treinamentos na agenda pública

- A agenda pública passa a incluir treinamentos publicados pelo clube, além de eventos e reuniões.
- Os treinamentos recebem identificação própria nos detalhes, na listagem e no resumo da agenda.
- A estrutura pública aceita somente os dados da coleção `trainings`, sem incluir informações internas de frequência.
- Validador atualizado para reconhecer a nova coleção pública.


## Revisão 1.1.17 — Integração final dos treinamentos

- Agenda pública consome a coleção `data.trainings` publicada pela Gestão do Portal.
- Treinamentos aparecem na listagem e no calendário, com acesso aos detalhes e opção de adicionar ao calendário pessoal.
- O resumo da Agenda contabiliza treinamentos separadamente.
- Cards preservam a estrutura visual comum da agenda, com identificação roxa discreta para treinamento.
- A leitura das coleções de eventos, reuniões e treinamentos tolera listas ausentes sem interromper a página.
- Atualizados os identificadores de cache dos módulos para evitar servir JavaScript antigo após a publicação.
