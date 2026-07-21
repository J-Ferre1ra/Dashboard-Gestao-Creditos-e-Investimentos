# 📊 Dashboard de Gestão Financeira (Vanilla JS)

## 💻 Sobre o Projeto
Este projeto evoluiu de uma interface estática (Wireframe) para um painel corporativo dinâmico de gestão financeira pessoal. O objetivo da aplicação é permitir que o usuário cadastre, visualize e compare o rendimento de seus ativos (Aportes) e o controle de seus passivos (Dívidas), calculando o saldo real em tempo real.

## 🚀 Funcionalidades (Motor Lógico)
- **Gestão de Entradas e Saídas:** Cadastro e exclusão (CRUD) de aportes e dívidas ativas.
- **Cálculo em Tempo Real:** O painel utiliza o método `.reduce()` para recalcular os limites comprometidos e disponíveis automaticamente a cada nova interação do usuário.
- **Conversão de Tipos:** Blindagem da integridade matemática garantindo a conversão de Strings (Inputs HTML) para Numbers antes do processamento lógico.

## 🏗️ Arquitetura de Interface e Decisões Técnicas
O layout foi construído com foco estrito em engenharia de interface e responsividade, sem o uso de frameworks externos:
* **CSS Grid Layout (Macro-estrutura):** Utilizado para construir a "planta baixa" da aplicação. No Desktop, a tela é dividida simetricamente em duas colunas (`1fr 1fr`).
* **Flexbox (Micro-layout):** Aplicado no formulário e no cabeçalho para alinhamento e distribuição espacial dos componentes.
* **Mobile-First / Media Queries:** Regra de responsividade aplicada (`max-width: 768px`) para garantir que o Grid sofra uma mutação para uma única coluna, empilhando as informações para leitura fluida no celular.
* **Manipulação de DOM:** Uso estruturado de `createElement`, `appendChild` e `innerHTML` (Template Literals) para injetar componentes visuais na tela sob demanda.

## 🛠️ Tecnologias Utilizadas
* HTML5 (Semântico)
* CSS3 (Grid & Flexbox)
* JavaScript (Vanilla)

## ⚙️ Como Executar
Por ser uma aplicação puramente Client-Side, não há necessidade de instalação de dependências.
1. Clone este repositório.
2. Abra o arquivo `index.html` diretamente no seu navegador.