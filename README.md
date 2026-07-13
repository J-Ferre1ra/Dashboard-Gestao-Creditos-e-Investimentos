# 📊 Dashboard de Gestão Financeira (Wireframe Responsivo)

## 💻 Sobre o Projeto
Este projeto é a construção de uma interface estática (Wireframe) para um painel corporativo de gestão financeira pessoal. O objetivo da aplicação é permitir que o usuário visualize e compare, na mesma tela, o rendimento de seus ativos (CDB) e o controle de seus passivos (faturas de cartão e parcelamentos).

## 🚀 Arquitetura e Decisões Técnicas
O layout foi construído com foco estrito em engenharia de interface e responsividade, sem o uso de frameworks externos. As seguintes ferramentas estruturais foram aplicadas:

* **CSS Grid Layout (Macro-estrutura):** Utilizado para construir a "planta baixa" da aplicação. No Desktop, a tela é dividida simetricamente em duas colunas (`1fr 1fr`), isolando o formulário de aportes da tabela de dívidas.
* **Flexbox (Micro-layout):** Aplicado no formulário e no cabeçalho para alinhamento e distribuição espacial dos componentes (uso de `gap` e `flex-direction: column` para evitar quebra de interface).
* **Mobile-First / Media Queries:** Regra de responsividade aplicada (`max-width: 768px`) para garantir que o Grid sofra uma mutação para uma única coluna (`1fr`) em dispositivos móveis, empilhando as informações para uma leitura fluida.
* **HTML5 Semântico:** Uso correto de tags como `<header>`, `<main>`, `<section>` e `<form>` para garantir acessibilidade e SEO.

## 🛠️ Tecnologias Utilizadas
* HTML5
* CSS3 (Grid & Flexbox)

## ⚙️ Como Executar
Por ser uma aplicação puramente estática, não há necessidade de instalação de dependências ou build.
1. Clone este repositório.
2. Abra o arquivo `index.html` diretamente no seu navegador de preferência.

---
*Desenvolvido com foco em fundamentos de Front-End.*