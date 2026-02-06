# 💰 Finance Goal — Meta Financeira

**Finance Goal** é um micro-produto financeiro que ajuda pessoas a entenderem quanto podem guardar por mês e em quanto tempo alcançar uma meta financeira, com base na sua realidade atual.

🔗 **Live Demo:** [Acessar aplicação]([[https://seu-link-aqui](https://victor-f-padua.github.io/Finance-Goal/)])

> Projeto focado em transformar números em decisões financeiras reais.

---

## 🎯 Objetivo do Projeto

Ajudar usuários que sofrem com **falta de organização financeira** a responder perguntas como:

- Quanto posso guardar por mês?
- Em quantos meses alcanço minha meta?
- O que preciso mudar quando a meta não é possível?

Tudo isso de forma simples, visual e direta.

---

## 🧠 Como Funciona

O usuário informa:

- **Renda mensal** (obrigatório)
- **Gastos fixos mensais** (obrigatório)
- **Valor da meta financeira** (obrigatório)
- **Porcentagem que deseja guardar** (opcional — padrão: 20%)

Com base nesses dados, o sistema:

- Calcula quanto sobra no mês
- Avalia se a meta é viável
- Mostra o tempo necessário para alcançá-la
- Gera **recomendações automáticas** quando necessário

---

## ⚙️ Regras Inteligentes do Sistema

- Se a porcentagem não for informada → **20% é usada como padrão**
- Se os gastos forem iguais à renda → **alerta (warning)**
- Se os gastos forem maiores que a renda → **erro (déficit)**
- Se a meta for maior do que o valor possível de guardar →  
  o sistema mostra **quanto reduzir de gastos ou aumentar de renda**

Todos os feedbacks são baseados em **números reais**, não mensagens genéricas.

---

## ✨ Funcionalidades

- Feedback visual por estado:
  - ✅ Sucesso
  - ⚠️ Alerta
  - ❌ Erro
- Destaque visual para valores importantes
- Recomendações financeiras automáticas
- Modo escuro com animação suave
- Interface simples e responsiva

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**
- **CSS3**
- **JavaScript (Vanilla JS)**

Sem frameworks. Sem bibliotecas externas.  
Foco em **lógica, clareza e experiência do usuário**.

---

## 📸 Preview

![Preview do projeto](./assets/Site-Finance.png)

---

## 🚀 Como Executar o Projeto

```bash
# Clone o repositório
git clone https://github.com/Victor-F-Padua/finance-goal.git

# Acesse a pasta
cd finance-goal

# Abra o index.html no navegador
```

---

## 📌 Aprendizados

Este projeto reforça conceitos como:

- Manipulação de DOM
- Controle de estado visual
- Separação entre lógica, estrutura e estilo
- Pensamento de produto aplicado ao código
- UX para aplicações financeiras simples

---

## 📈 Possíveis Melhorias Futuras

- Salvamento de dados no localStorage
- Sugestões de investimentos
- Gráficos de progresso

---

## 👤 Autor

Victor Ferreira de Pádua  
Desenvolvedor Front-end em formação


---

## ⭐ Consideração Final

Este não é apenas um cálculo financeiro.
É uma ferramenta de consciência financeira.

Se este projeto te ajudou de alguma forma, considere deixar uma ⭐ no repositório.
