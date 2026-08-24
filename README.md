# ⚽ OldBoys FC - Portal Oficial

Portal web oficial do **OldBoys FC**, tradicional clube de futebol de veteranos fundado em 17 de dezembro de 2017. O aplicativo oferece uma experiência completa para torcedores, atletas, comissão técnica e diretoria do clube, reunindo notícias, elenco oficial, auto-inscrição de atletas, agendamento de amistosos, histórico de partidas, contagem regressiva em tempo real, mural de memórias, sala de troféus, linha do tempo histórica, loja oficial e painel administrativo integrado com **Firebase Firestore**.

---

## 🌟 Funcionalidades Principais

### 1. 🏠 Capa & Destaques (Hero Section)
- **Contador Regressivo em Tempo Real**: Atualizado dinamicamente até a data e hora do próximo confronto cadastrado no sistema.
- **Personalização Dinâmica**: Título, slogans, brasão e imagem de fundo gerenciáveis pelo painel administrativo.
- **Ações Rápidas**: Acesso direto para auto-inscrição de atletas ("Quero Jogar"), próximos jogos, elenco e loja oficial.

### 2. 👥 Elenco Oficial & Ficha Técnica dos Jogadores
- **Visualização por Posições**: Filtros rápidos para Goleiros, Defensores, Meio-Campo e Atacantes.
- **Ficha Técnica Detalhada (`PlayerModal`)**:
  - Estatísticas individuais (partidas, gols, assistências, tempo de clube, idade).
  - Pé preferido, biografia e histórico esportivo.
  - Gráfico de atributos e características técnicas em campo.
- **Banner de Recrutamento & Seletiva**: Chamada direta para novos talentos se candidatarem a vestir o manto do clube.

### 3. ✍️ Cadastro de Atleta & Seletiva Online (`AthleteRegistrationModal`)
- **Auto-Inscrição de Jogadores**: Formulário completo acessível pelo cabeçalho ("Quero Jogar"), seção do elenco e rodapé.
- **Campos do Cadastro**:
  - Dados pessoais (Nome completo, apelido de jogo, data de nascimento com cálculo de idade, cidade/bairro).
  - Contatos diretos (WhatsApp e e-mail).
  - Posição em campo, pé preferido e número de camisa desejado.
  - Upload / anexo de foto do atleta.
  - Histórico de clubes anteriores, experiência e termos de aptidão física.
- **Integração Automática**: Ao ser aprovado no Painel Admin, o atleta é **automaticamente integrado ao elenco oficial** e exibido no site.

### 4. 📰 Central de Notícias
- Artigos e comunicados com categorização por tags (Avisos, Jogos, Eventos, Elenco).
- Modal de leitura completa (`NewsModal`) com galeria de fotos e texto formatado.
- Busca em tempo real e gerenciamento completo no painel administrativo.

### 5. ⚽ Campeonatos, Calendário & Agendamento de Amistosos
- **Histórico de Resultados**: Detalhes dos jogos realizados com placares, escalações e autores dos gols (`MatchDetailModal`).
- **Próximos Compromissos**: Local, data, horário e contagem regressiva integrada.
- **Tabela de Classificação Dinâmica e Matemática**: Gestão completa de ligas e campeonatos, onde o sistema calcula automaticamente os Pontos, Jogos (J), Vitórias (V), Empates (E), Derrotas (D), Gols Pró (GP), Gols Contra (GC) e Saldo de Gols (SG) baseado nos resultados cadastrados, exibindo a forma recente (últimos 5 jogos) de cada equipe.
- **Solicitação de Amistosos (`BookMatchModal`)**: Formulário para times adversários solicitarem partidas contra o OldBoys FC com envio de dados de contato e local sugerido.

### 6. 🏆 História, Linha do Tempo & Sala de Troféus
- **Linha do Tempo Interativa**: Marcos históricos da fundação aos dias atuais.
- **Sala de Troféus**: Galeria de títulos, taças e conquistas do clube com ano e descrição.
- **Mural de Memórias & Galeria de Fotos**: Fotos organizadas por categorias (*Conquistas, Jogos, Resenha, Histórico, Torcida, Bastidores*) com visualizador em tela cheia (`GalleryModal`).

### 7. 🛍️ Loja Oficial & Checkout
- Catálogo de uniformes oficiais, regatas, agasalhos e acessórios.
- Seleção de tamanhos, carrinho de compras deslizante (`CartDrawer`) e finalização direta de pedidos via WhatsApp / PIX.

### 8. 🛡️ Painel Administrativo Completo (`/admin`)
- Autenticação segura de diretores e administradores.
- **Módulos de Gestão**:
  - **Candidaturas & Atletas**: Fila de avaliação de novos atletas inscritos pelo site, aprovação com definição de camisa e integração imediata ao elenco, recusa com justificativa e contato direto via WhatsApp.
  - **Elenco & Jogadores**: Adicionar, editar idade/estatísticas/fotos e remover atletas do elenco oficial.
  - **Notícias**: Publicação e edição de comunicados com suporte a upload de imagens.
  - **Campeonatos & Ligas (`AdminChampionshipsTab`)**: Gestão de campeonatos simultâneos, cadastro de times participantes e lançamento de resultados que alimentam a tabela de classificação oficial.
  - **Jogos & Resultados**: Cadastro de novos jogos, definição do próximo confronto em destaque e atualização de placares da agenda de amistosos.
  - **Mural de Memórias & Galeria**: Inserção de fotos com categorias e destaques.
  - **Linha do Tempo**: Criação e reordenação de marcos e momentos históricos.
  - **Sala de Troféus**: Gestão de conquistas e títulos.
  - **Loja**: Cadastro de produtos, fotos, tamanhos e valores.
  - **Hero & Configurações**: Personalização visual da capa e slogans.
  - **Backup & Restauração**: Exportação e importação completa em formato JSON.

---

## 🚀 Tecnologias Utilizadas

- **Frontend**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Ícones**: [Lucide React](https://lucide.react.dev/)
- **Animações**: [Motion](https://motion.dev/)
- **Banco de Dados & Persistência**: [Firebase Firestore](https://firebase.google.com/) (tempo real com fallback no `localStorage`)
- **Autenticação**: [Firebase Auth](https://firebase.google.com/products/auth)
- **Build Tool / Dev Server**: [Vite](https://vitejs.dev/)

---

## 📂 Estrutura do Projeto

```text
├── src/
│   ├── components/                   # Componentes modulares da interface
│   │   ├── AdminPanel.tsx            # Painel Administrativo completo (CRUD de todas as seções)
│   │   ├── AthleteRegistrationModal.tsx # Modal de auto-inscrição de atletas na seletiva
│   │   ├── BookMatchModal.tsx        # Modal de solicitação de amistosos por adversários
│   │   ├── CartDrawer.tsx            # Gaveta deslizante do carrinho de compras
│   │   ├── CheckoutModal.tsx         # Modal de confirmação e checkout de produtos
│   │   ├── Footer.tsx                # Rodapé institucional e links de navegação
│   │   ├── GalleryModal.tsx          # Modal em tela cheia para fotos do mural
│   │   ├── Header.tsx                # Cabeçalho responsivo, menu mobile e ações
│   │   ├── HeroSection.tsx           # Seção principal com contador regressivo em tempo real
│   │   ├── HistorySection.tsx        # Linha do tempo, sala de troféus e mural de memórias
│   │   ├── ImageUploadField.tsx      # Componente com suporte a upload/câmera e URL
│   │   ├── MatchDetailModal.tsx      # Detalhes completos de uma partida
│   │   ├── MatchesSection.tsx        # Calendário de jogos e resultados
│   │   ├── MembershipSection.tsx     # Planos de sócio-torcedor e apoiador
│   │   ├── NewsModal.tsx             # Modal de leitura detalhada de notícias
│   │   ├── NewsSection.tsx           # Grade de notícias e comunicados
│   │   ├── PlayerModal.tsx           # Ficha técnica e estatísticas do jogador
│   │   ├── SquadSection.tsx          # Elenco de atletas dividido por posições
│   │   └── StoreSection.tsx          # Loja de produtos oficiais do clube
│   ├── context/
│   │   └── ClubDataContext.tsx      # Gerenciamento global de estado e listeners Firestore
│   ├── data/
│   │   └── mockData.ts              # Dados iniciais e estruturas de fallback
│   ├── utils/
│   │   └── dateUtils.ts             # Funções utilitárias de formatação e contagem de tempo
│   ├── types.ts                     # Definições de tipos e interfaces TypeScript
│   ├── App.tsx                      # Componente raiz da aplicação
│   ├── index.css                    # Folha de estilos global (Tailwind CSS)
│   └── main.tsx                     # Ponto de entrada React
├── public/                          # Recursos estáticos e favicons
├── package.json                     # Dependências e scripts de execução
├── metadata.json                    # Metadados e permissões da aplicação
└── README.md                        # Documentação oficial do projeto
```

---

## 🛠️ Como Executar o Projeto Localmente

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Passo a Passo

1. **Instale as dependências**:
   ```bash
   npm install
   ```

2. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

3. **Acesse no navegador**:
   Acesse `http://localhost:3000`

---

## 🔐 Acesso Administrativo

Para acessar o Painel Admin do clube:
1. Clique no botão **"Admin"** no cabeçalho ou no link de administração no rodapé.
2. Faça login com as credenciais administrativas cadastradas ou autentique-se via Firebase Auth.
3. Todas as alterações salvas são sincronizadas imediatamente com o banco de dados Firebase Firestore e refletidas no site em tempo real.

---

## 📄 Licença

Este projeto é de propriedade exclusiva do **OldBoys FC**. Todos os direitos reservados.

