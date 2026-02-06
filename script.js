// ====== THEME ======
const toggle = document.getElementById("toggleTheme");
const savedTheme = localStorage.getItem("theme");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme) {
  document.body.classList.toggle("dark", savedTheme === "dark");
} else if (systemDark) {
  document.body.classList.add("dark");
}

function updateIcon() {
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

toggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");

  updateIcon();
  showThemeFeedback(isDark ? "Tema escuro ativado" : "Tema claro ativado");
});

const themeFeedback = document.getElementById("themeFeedback");

function showThemeFeedback(text) {
  themeFeedback.textContent = text;
  themeFeedback.classList.add("show");

  setTimeout(() => {
    themeFeedback.classList.remove("show");
  }, 1500);
}

updateIcon();

// ====== RESULT HANDLER ======
const result = document.getElementById("result");

const RESULT_STATES = ["error", "success", "warning", "show"];

function showResult(message, type) {
  // conteúdo
  result.innerHTML = message;

  // remove qualquer estado anterior
  result.classList.remove(...RESULT_STATES);

  // aplica o estado atual
  result.classList.add(type, "show");
}



// ====== CALCULATION ======
function CalculateGoal() {
  const income = Number(document.getElementById("income").value);
  const expenses = Number(document.getElementById("expenses").value);
  const goal = Number(document.getElementById("goal").value);
  let percentage = Number(document.getElementById("percentage").value);
  let usedDefaultPercentage = false;


  if (!income || !expenses || !goal) {
    showResult("Preencha todos os campos obrigatórios.", "error");
    return;
  }

  if (!percentage) {
    percentage = 20;
    usedDefaultPercentage = true;
  }

  const surplus = income - expenses;

if (surplus <= 0) {
  const deficit = Math.abs(surplus);
  const isZero = surplus === 0;

  showResult(
    `<div class="result-content">
      ${
        isZero
          ? "Sua renda mensal está <strong>exatamente no limite</strong> dos seus gastos."
          : "Atualmente, seus gastos <strong>superam sua renda</strong>."
      }
     </div>

     <div class="recommendation">
       Para melhorar sua situação financeira, será necessário:
       <ul>
         <li>Reduzir seus gastos mensais em pelo menos 
           <span class="highlight">R$ ${deficit.toFixed(2)}</span>, ou
         </li>
         <li>Aumentar sua renda mensal nesse mesmo valor.</li>
       </ul>
     </div>`,
    isZero ? "warning" : "error"
  );
  return;
}



  const monthlySave = income * (percentage / 100);

if (monthlySave > surplus) {
  const gap = monthlySave - surplus;

  showResult(
    `<div class="result-content">
      Você deseja guardar 
      <span class="highlight">R$ ${monthlySave.toFixed(2)}</span>, 
      mas com sua realidade atual só sobram 
      <span class="highlight">R$ ${surplus.toFixed(2)}</span>.
     </div>

     <div class="recommendation">
       Para atingir essa meta, será necessário:
       <ul>
         <li>Reduzir seus gastos em pelo menos 
           <span class="highlight">R$ ${gap.toFixed(2)}</span>, ou
         </li>
         <li>Aumentar sua renda mensal nesse mesmo valor.</li>
       </ul>
     </div>`,
    "error"
  );
  return;
}


  const months = Math.ceil(goal / monthlySave);

  let message = `
Com sua renda atual, é possível guardar 
<span class="highlight">R$ ${monthlySave.toFixed(2)}</span> por mês.<br>
Mantendo esse ritmo, sua meta será alcançada em 
<span class="highlight">${months}</span> meses.
`;
  ;

  if (usedDefaultPercentage) {
    message =
      `<div class="percentage-warning">
     Nenhuma porcentagem informada. Usando <strong>20%</strong> como padrão.
   </div>
   <div class="result-content">
     ${message}
   </div>`;

  }


  showResult(message, "success");


}
