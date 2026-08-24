# 📋 Notas de Versão & Histórico de Atualizações (Release Notes)
**OldBoys FC — Portal Oficial do Clube**

Acompanhe abaixo o histórico completo de versões, melhorias, correções e novas funcionalidades implementadas no portal do OldBoys FC.

---

## 🏆 [v1.6.0] — Gestão de Campeonatos & Tabela de Classificação Automática
**Data:** 20 de Agosto de 2026

### ✨ Novidades
- **Gestão Completa de Campeonatos (`AdminChampionshipsTab`)**:
  - Nova aba no Painel Administrativo exclusiva para gerenciamento de Campeonatos e Ligas.
  - Cadastro de múltiplos campeonatos com definição de temporada/ano e controle de ativação (Campeonatos ativos ficam visíveis ao público).
  - Controle de times participantes de forma flexível, permitindo adicionar os adversários de cada competição.
- **Lançamento Oficial de Resultados (`Match Results`)**:
  - Interface ágil para registrar os placares dos jogos realizados, definindo as equipes, data, rodada e pontuações.
- **Tabela de Classificação Dinâmica e Matemática (`Standings Table`)**:
  - A tabela na seção de *Jogos* agora é **100% dinâmica e automática**.
  - O sistema calcula instantaneamente os Pontos, Jogos (J), Vitórias (V), Empates (E), Derrotas (D), Gols Pró (GP), Gols Contra (GC) e Saldo de Gols (SG) baseado nos resultados cadastrados.
  - Exibição gráfica da forma da equipe (últimos 5 jogos - Vitórias, Empates e Derrotas) com ícones coloridos intuitivos.
  - Menu para o torcedor alternar a visualização da tabela caso existam múltiplos campeonatos simultâneos.

---

## 🚀 [v1.5.0] — Sistema de Recrutamento de Atletas & Integração Automática com o Elenco
**Data:** 20 de Agosto de 2026

### ✨ Novidades
- **Auto-Inscrição de Atletas (`AthleteRegistrationModal`)**:
  - Formulário completo para novos jogadores se candidatarem à seletiva do clube.
  - Coleta de dados pessoais: nome completo, apelido em campo, data de nascimento com cálculo automático de idade, cidade/bairro, telefone/WhatsApp e e-mail.
  - Coleta de dados técnicos: posição em campo, pé preferido (destro/canhoto/ambidestro), número de camisa sugerido, foto de perfil/jogo e histórico esportivo.
  - Termo de aptidão física e compromisso com os valores da agremiação.
  - Botões de acesso rápido distribuídos no cabeçalho (*"Quero Jogar"*), menu mobile, seção do elenco e rodapé.
- **Aba de Gestão de Candidaturas no Painel do Administrador**:
  - Visualização de todas as inscrições com filtros por status (*Todas, Pendentes, Aprovadas, Recusadas*) e busca textual instantânea.
  - Botão de contato direto via WhatsApp com mensagem pré-formatada e e-mail.
  - **Aprovação com 1 Clique & Integração Automática**: Ao aprovar a candidatura, a diretoria define o número oficial da camisa e a posição final, inserindo o atleta **diretamente no Elenco Oficial (Squad)** e no banco Firestore em tempo real.
  - Sistema de recusa com registro de justificativa interna.

### 🛠️ Melhorias & Ajustes
- Inclusão do campo de edição de idade diretamente no cadastro e edição de jogadores no painel de administração.
- Banner dinâmico de recrutamento na seção do elenco convidando novos atletas a participarem da seletiva.
- Atualização completa do `README.md` com a arquitetura e fluxos operacionais recentes.

---

## 🏆 [v1.4.0] — Linha do Tempo Histórica, Sala de Troféus & Mural de Memórias
**Data:** Agosto de 2026

### ✨ Novidades
- **Linha do Tempo Interativa (`Timeline`)**:
  - Apresentação visual da trajetória do clube desde a sua fundação em 17 de dezembro de 2017 até os dias atuais.
  - Gerenciamento completo pelo painel administrativo (adição, edição de anos, descrição e exclusão).
- **Sala de Troféus Oficial**:
  - Exibição das taças, títulos e conquistas comemorativas do clube.
  - Cadastro de títulos com ano da conquista, categoria e descrição do campeonato.
- **Visualizador em Tela Cheia (`GalleryModal`)**:
  - Modal imersivo para fotos do mural de memórias com navegação por setas (teclado e botões), zoom e categorização (*Conquistas, Jogos, Resenha, Histórico, Torcida, Bastidores*).

---

## ☁️ [v1.3.0] — Sincronização em Tempo Real com Firebase Firestore
**Data:** Agosto de 2026

### ✨ Novidades
- **Persistência em Nuvem com Firestore**:
  - Integração do banco de dados Firestore para sincronização em tempo real de notícias, elenco, partidas, produtos, fotos, eventos da linha do tempo e candidaturas.
  - Modo híbrido com fallback no `localStorage` para garantir funcionamento contínuo e responsividade mesmo offline.
- **Sistema de Backup & Restauração**:
  - Exportação completa de todos os dados do clube em formato JSON.
  - Importação e restauração com validação de estrutura e opção de reset para dados padrão de fábrica.

---

## 🛍️ [v1.2.0] — Loja Oficial & Agendamento de Amistosos
**Data:** Julho de 2026

### ✨ Novidades
- **Loja Oficial do Clube (`StoreSection` & `CartDrawer`)**:
  - Vitrine de produtos oficiais: camisas titulares/reservas, agasalhos, regatas e bonés.
  - Seleção dinâmica de tamanhos (P, M, G, GG, XG) e quantidade.
  - Carrinho lateral deslizante com cálculo de frete e valor total.
  - Checkout facilitado com encaminhamento dos itens via WhatsApp e opção de chave PIX do clube.
- **Agendamento de Amistosos (`BookMatchModal`)**:
  - Formulário para equipes adversárias solicitarem confrontos amistosos contra o OldBoys FC.
  - Notificação dos detalhes do time adversário, campo sugerido, data e contatos.

---

## ⚽ [v1.1.0] — Gestão de Jogos, Placares & Estatísticas de Atletas
**Data:** Junho de 2026

### ✨ Novidades
- **Calendário & Histórico de Partidas (`MatchesSection`)**:
  - Lista de próximos compromissos e histórico de jogos com placares oficiais.
  - Modal de detalhes da partida (`MatchDetailModal`) com lista de relacionados, autores dos gols e observações do confronto.
  - Contagem regressiva em tempo real no cabeçalho/hero até o apito inicial do próximo jogo.
- **Ficha Técnica Individual dos Atletas (`PlayerModal`)**:
  - Gráfico de atributos em teia (velocidade, passe, finalização, defesa, drible, vigor).
  - Estatísticas de jogos disputados, gols, assistências, pé preferido e biografia esportiva.

---

## 🏛️ [v1.0.0] — Lançamento do Portal Oficial OldBoys FC
**Data:** Maio de 2026

### ✨ Funcionalidades Principais
- **Identidade Visual**: Design temático nas cores oficiais do clube (azul marinho, dourado e preto), com tipografia de alto contraste e layout mobile-first.
- **Seções Fundamentais**:
  - Capa dinâmica com slogans e insígnias.
  - Central de notícias com leitura em modal e categorização.
  - Galeria do elenco oficial.
  - Seção de planos para sócios-torcedores e apoiadores.
  - Rodapé institucional com links úteis, redes sociais e inscrição em newsletter.
- **Painel Administrativo Inicial (`AdminPanel`)**:
  - Interface segura com autenticação para controle de notícias, jogadores e configurações gerais.
