# 🥍 Lacrosse Brasil | Esporte, Estratégia e Comunidade

Portal web informativo, responsivo e acessível dedicado à difusão do **Lacrosse** no Brasil — apresentando sua origem histórica, regras fundamentais, equipamentos de proteção, posições táticas em campo, central de acessibilidade e área exclusiva para atletas.

🔗 **Acesse a aplicação online:** [keviinfree.github.io/projeto-lacrosse](https://keviinfree.github.io/projeto-lacrosse/)

---

## 📋 Sobre o Projeto

Desenvolvido como **Projeto Final da disciplina de Desenvolvimento de Interfaces (2/2026)**, o **Lacrosse Brasil** consolida boas práticas de **UI/UX**, **Heurísticas de Usabilidade de Nielsen** e critérios de acessibilidade digital da **WCAG 2.1**, utilizando exclusivamente tecnologias web nativas (**HTML5**, **CSS3** e **JavaScript Vanilla**) sem dependência de frameworks externos.

### 🎯 Objetivos
- Educar novos entusiastas sobre a dinâmica e a cultura do Lacrosse no Brasil e no mundo.
- Oferecer navegação intuitiva, não-linear e adaptável a diferentes dispositivos (*Mobile-First*).
- Garantir inclusão digital por meio de controles persistentes de tema, tipografia, contraste e leitura.
- Facilitar o agendamento de treinos experimentais e o acesso de atletas cadastrados.

---

## ✨ Funcionalidades Principais

### 1. Central e Barra de Acessibilidade Persistente (`acessibilidade.html` + Barra Superior)
- **Alternância de Tema (Light Mode / Dark Mode):** Troca instantânea entre modo claro e escuro com salvamento automático via `localStorage` em todas as páginas do site.
- **Escalonamento Dinâmico de Tipografia (`A-`, `A`, `A+`):** Ajuste proporcional da fonte raiz (`rem`, entre `12px` e `22px`) sem comprometer a responsividade do layout.
- **Modo Alto Contraste e Espaçamento Ampliado:** Recursos dedicados na página `acessibilidade.html` para reforço máximo de contraste e aumento do espaçamento entre linhas, letras e palavras.
- **Acessibilidade Semântica e por Teclado:** Uso de atributos ARIA (`role`, `aria-label`, `aria-selected`, `aria-live`, `aria-expanded`), indicadores visuais de foco (`:focus-visible`), textos alternativos (`alt`) e feedback visual não dependente apenas de cores (combinando bordas e ícones).

### 2. Navegação Responsiva (Mobile-First)
- Cabeçalho fixo (`sticky`) com logotipo institucional, links âncora para as seções principais e botão de destaque para a **Área do Atleta**.
- Menu hambúrguer colapsável adaptado para telas menores (`max-width: 768px`).

### 3. Carrossel de Destaques Interativo
- Exibição de imagens temáticas com legendas descritivas translúcidas.
- Controles manuais (botões anterior/próximo), indicadores visuais de slide gerados dinamicamente, suporte à navegação por setas do teclado (`←` / `→`) e rotação automática pausável ao passar o cursor.

### 4. Abas de Pesquisa Dinâmicas ("Explore o Lacrosse")
- Navegação segmentada em abas (**História**, **Regras Básicas** e **Equipamentos**) que alterna os painéis de conteúdo em tempo real sem recarregar a página.

### 5. Grid de Posições em Campo
- Cartões explicativos responsivos detalhando as funções táticas de **Atacantes (Attack)**, **Meio-Campistas (Midfield)** e **Defensores (Defense)** com efeito visual de elevação (`hover`) e fallback automático de imagem.

### 6. Formulário de Contato e Área do Atleta (`login.html`)
- **Agendamento de Treino Experimental:** Validação completa em JavaScript (campos obrigatórios e formato de e-mail) com destaque nos campos inválidos e mensagens acessíveis (`role="alert"`).
- **Login do Atleta:** Página dedicada à autenticação de membros para consulta de planilhas e calendário de treinos, mantendo o mesmo padrão visual e as preferências de acessibilidade.

---

## 🎨 Identidade Visual e Paleta de Cores (WCAG 2.1)

A identidade visual foi projetada para equilibrar legibilidade, conforto visual e simbolismo esportivo:

| Papel na Interface | Modo Claro (Light) | Modo Escuro (Dark) | Significado / Função |
| :--- | :---: | :---: | :--- |
| **Cor Primária** | `#1B4332` (Verde Profundo) | `#34D399` (Verde Esmeralda) | Remete ao gramado, vitalidade e solidez institucional |
| **Cor de Destaque (Accent)** | `#B45309` (Âmbar) | `#FBBF24` (Dourado) | Guia o olhar para CTAs, botões e abas ativas |
| **Fundo Principal** | `#F8FAFC` (Ardósia Claro) | `#0F172A` (Ardósia Escuro) | Base neutra para leitura prolongada sem fadiga |
| **Superfície / Cards** | `#FFFFFF` (Branco) | `#1E293B` (Ardósia Médio) | Separação clara entre blocos de conteúdo |
| **Texto Principal** | `#0F172A` | `#F1F5F9` | Contraste validado segundo diretrizes WCAG 2.1 |

---

## 📂 Estrutura de Diretórios

```text
projeto-lacrosse/
├── index.html            # Página principal (carrossel, abas, posições, contato e rodapé)
├── login.html            # Página de autenticação (Área do Atleta)
├── acessibilidade.html   # Central dedicada de acessibilidade e preferências visuais
├── css/
│   └── style.css         # Folha de estilos, variáveis CSS (:root), temas e responsividade
├── js/
│   └── script.js         # Lógica de acessibilidade, carrossel, abas e validação
└── README.md             # Documentação técnica do projeto
