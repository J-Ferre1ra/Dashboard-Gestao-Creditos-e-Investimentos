# 📊 Dashboard de Gestão Financeira

## 🔗 Acesso ao Projeto
[Visualizar o Dashboard Online](https://j-ferre1ra.github.io/Dashboard-Gestao-Creditos-e-Investimentos/)

## 💻 Sobre o Projeto
Este projeto evoluiu de uma interface estática para um painel corporativo dinâmico de gestão financeira pessoal. O objetivo da aplicação é permitir que o usuário cadastre, visualize e compare o rendimento de seus ativos (Aportes) e o controle de seus passivos (Dívidas), calculando o saldo real em tempo real. Recentemente, a camada visual foi inteiramente refatorada para adotar um Design System moderno utilizando Tailwind CSS, mantendo o motor lógico em JavaScript intacto.

## 🚀 Funcionalidades (Motor Lógico)
- **Gestão de Entradas e Saídas:** Cadastro e exclusão (CRUD) de aportes e dívidas ativas.
- **Cálculo em Tempo Real:** O painel utiliza o método `.reduce()` para recalcular os limites comprometidos e disponíveis automaticamente a cada nova interação do usuário.
- **Conversão de Tipos:** Blindagem da integridade matemática garantindo a conversão de Strings (Inputs HTML) para Numbers antes do processamento lógico.

## 🏗️ Arquitetura de Interface e Decisões Técnicas
A interface sofreu um processo de "Retrofit", migrando do CSS legado em arquivos separados para a arquitetura "Utility-First" do Tailwind CSS:
* **Grid Responsivo Integrado:** Utilização das classes `grid grid-cols-1 md:grid-cols-2` para garantir a mutação fluida de uma coluna no mobile (Mobile-First) para duas colunas simétricas no desktop, eliminando a necessidade de Media Queries manuais.
* **Micro-layout com Flexbox:** Comandos de empilhamento (`flex-col`) aplicados diretamente no DOM para alinhamento rápido de formulários e cabeçalhos.
* **Integração DOM + Tailwind:** Uso estruturado de `createElement` e a propriedade `.className` no motor JavaScript para injetar os "tokens" visuais do Tailwind nos elementos gerados sob demanda (Lista de Aportes e Tabela de Dívidas).
* **Design System:** Padronização de paleta corporativa (`slate` e `blue`), sombras sutis e espaçamentos baseados em múltiplos de 4px diretamente na marcação.

## 🛠️ Tecnologias Utilizadas
* HTML5 (Semântico)
* Tailwind CSS (v4)
* JavaScript (Vanilla)

## ⚙️ Como Executar Localmente
Por ser uma aplicação puramente Client-Side e importar o Tailwind via CDN, não há necessidade de build ou instalação de dependências.
1. Clone este repositório.
2. Abra o arquivo `index.html` diretamente no seu navegador.