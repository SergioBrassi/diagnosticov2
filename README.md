# Diagnóstico Sky Blue v2

Crie uma aplicação web chamada "Stress Test Financeiro: A Hemorragia Invisível". Esta ferramenta é o passo final de um funil de vendas para donos de clínicas. Ela deve materializar o prejuízo financeiro que o gestor tem hoje por não usar IA.

Lógica de Negócio (Baseada no Livro "A Hemorragia Invisível"): A calculadora deve seguir estritamente esta lógica matemática para gerar o diagnóstico:

Variáveis de Entrada (Inputs):

NUM_MEDICOS: Quantidade de médicos/cadeiras na clínica.

TICKET_MEDIO: Valor médio por consulta/procedimento (em R$).

AGENDAMENTOS_DIA: Média de atendimentos agendados por dia (por médico).

Algoritmo de Perda (O "Cálculo do Caos"):

Ralo 1 (Telefone/Zap Ocupado): Estima-se que para cada 10 agendamentos, 3 oportunidades foram perdidas na telefonia/whatsapp (30% de perda de demanda reprimida).

Fórmula: PERDA_LEAD = (AGENDAMENTOS_DIA * 0.3) * TICKET_MEDIO

Ralo 2 (No-Show Sem Reposição): Estima-se 20% de falta.

Fórmula: PERDA_NOSHOW = (AGENDAMENTOS_DIA * 0.2) * TICKET_MEDIO

Hemorragia Diária Total: (PERDA_LEAD + PERDA_NOSHOW) * NUM_MEDICOS

Hemorragia Mensal: Diária * 22 (dias úteis).

Hemorragia Anual: Mensal * 12.

Interface Visual (UI - Deep Tech/Dark Mode):

Estilo: Cyberpunk corporativo, fundo slate-950, textos em teal-400 (verde neon) e alertas em red-500 (vermelho sangue).

Passo 1 (Inputs): Crie Sliders elegantes para os inputs acima.

Default: 3 Médicos, Ticket R$ 400, 10 Agendamentos/dia. (Isso deve resultar no exemplo do livro de aprox R$ 44k/mês de perda).

Passo 2 (Processamento): Animação de "Auditando Agenda...", "Calculando Custo de Ociosidade...", "Verificando Taxa de Atendimento...".

Passo 3 (O Diagnóstico):

Mostre o valor "HEMORRAGIA ANUAL" em números gigantes, vermelhos e pulsantes.

Mostre um gráfico comparativo: "Faturamento Atual" vs "Faturamento Potencial com MedIAgent".

Abaixo, coloque o valor "RECUPERÁVEL HOJE" (60% da perda total) em Verde Neon.

Copywriting (Textos da Tela):

Título: "Diagnóstico de Receita Invisível".

Subtítulo: "Descubra quanto sua recepção manual custa por ano."

Botão Final: "Estancar Hemorragia Agora" (Link para agendamento).

O que mudou para alinhar com o E-book?

A Regra dos 22 Dias: No livro, você faz a conta baseada em dias úteis (R$ 2.000/dia x 22 = R$ 44.000). O prompt agora força essa multiplicação por 22, para bater com a conta mental do médico.


Separação dos "Ralos": O livro divide bem o que é "Telefone Ocupado" do que é "No-Show". O prompt pede para o Lovable calcular esses dois separadamente e somar, dando mais realismo.
+1


Escala por Médicos: O livro cita: "Se você tem uma rede com 5 clínicas...". Adicionei o input NUM_MEDICOS para que o dono de rede veja o prejuízo milionário dele (o "efeito multiplicador").

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://diagnosticov2.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f6bda043-5e0f-4f6e-bb79-4dd2d9b87e80).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
