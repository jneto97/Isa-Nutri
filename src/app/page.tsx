import React from "react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans selection:bg-[#2F4F4F] selection:text-white">

      {/* ─────────────────────────────────────────
          1. HERO Headline forte + deck copy + prova social acima da dobra
      ───────────────────────────────────────── */}
      <section className="relative w-full min-h-[100svh] flex flex-col lg:flex-row items-center justify-between px-6 lg:px-20 pt-8 pb-12 lg:py-24 overflow-hidden border-b border-gray-200 bg-white gap-8 lg:gap-0">
        <div className="w-full lg:w-1/2 flex flex-col items-start justify-center z-10 lg:pr-16 order-2 lg:order-1">

          {/* Prova social acima da dobra */}
          <div className="flex items-center gap-2 lg:gap-3 mb-6 lg:mb-8 bg-white border border-gray-200 px-4 py-2 lg:px-5 lg:py-3 shadow-sm">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-[#c9d8d8] border-2 border-white"></div>
              <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-[#a3bebe] border-2 border-white"></div>
              <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-[#7da3a3] border-2 border-white"></div>
            </div>
            <p className="text-[10px] lg:text-xs text-[#555] font-light">
              <strong className="text-[#1A1A1A] font-semibold">+200 mulheres</strong> já transformaram sua relação com a alimentação
            </p>
          </div>

          <div className="inline-block border-b border-[#1A1A1A] pb-1 mb-4 lg:mb-6 uppercase tracking-[0.2em] text-[10px] lg:text-xs font-semibold text-[#555555]">
            Dra. Isabelle Motta · Nutricionista Clínica
          </div>

          {/* Headline e Imagem Lado a Lado no Mobile */}
          <div className="flex flex-row items-center gap-4 mb-4 lg:mb-6 w-full">
            <h1 className="flex-1 font-serif text-[22px] sm:text-[26px] leading-[1.25] lg:text-5xl lg:text-6xl font-bold tracking-tight text-[#1A1A1A]">
              Por que você ainda não conseguiu emagrecer de verdade, e o que muda quando a nutrição é feita em volta da sua vida.
            </h1>
            <div className="w-[110px] h-[140px] shrink-0 relative lg:hidden">
              <div className="absolute inset-0 bg-[#ebebeb] rounded-tl-[30px] rounded-br-[30px] overflow-hidden shadow-md border-[3px] border-[#FAF9F6]">
                <div className="w-full h-full relative">
                  <Image
                    src="/images/hero-isabelle.jpg"
                    alt="Dra. Isabelle Motta"
                    fill
                    className="object-cover object-[75%_center]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Deck copy expande a headline, ativa a curiosidade */}
          <p className="text-base lg:text-xl text-[#444444] font-light leading-relaxed max-w-xl mb-3 lg:mb-4">
            Não é falta de força de vontade. É que nenhum método até hoje foi construído pra você, respeitando a sua rotina, o seu metabolismo e a sua realidade.
          </p>
          <p className="text-sm lg:text-base text-[#666] font-light leading-relaxed max-w-xl mb-6 lg:mb-10">
            O Método Reset existe pra acabar com esse ciclo. A alimentação que funciona porque cabe na sua vida e não porque você se forçou a caber nela.
          </p>

          <a
            href="#oferta"
            className="w-full sm:w-auto px-6 py-4 lg:px-10 lg:py-5 bg-[#2F4F4F] text-white font-medium text-[13px] lg:text-[15px] tracking-[0.1em] uppercase hover:bg-[#1f3636] transition-colors duration-300 shadow-xl text-center block"
          >
            Quero Começar Agora
          </a>

          {/* Micro-prova abaixo do CTA */}
          <p className="text-[10px] lg:text-xs text-[#888] mt-3 lg:mt-4 font-light text-center w-full sm:text-left">
            ✓ Garantia de 7 dias &nbsp;·&nbsp; ✓ Acesso imediato &nbsp;·&nbsp; ✓ Sem dietas malucas
          </p>
        </div>

        {/* Imagem da nutricionista (Desktop) */}
        <div className="hidden lg:flex w-full lg:w-1/2 h-[40vh] lg:h-[85vh] relative items-center justify-center order-1 lg:order-2">
          <div className="absolute inset-0 bg-[#ebebeb] rounded-tl-[80px] rounded-br-[80px] lg:rounded-tl-[120px] lg:rounded-br-[120px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.08)] lg:shadow-[0_20px_50px_rgba(0,0,0,0.08)] border-4 border-[#FAF9F6]">
            <div className="w-full h-full relative">
              <Image
                src="/images/hero-isabelle.jpg"
                alt="Dra. Isabelle Motta"
                fill
                className="object-cover object-[75%_center]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          2. DOR Dramatização antes de apresentar a solução
      ───────────────────────────────────────── */}
      <section className="py-24 px-6 bg-[#1A1A1A] border-b border-gray-800">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block border-b border-[#84a9a9] pb-1 mb-8 uppercase tracking-[0.2em] text-xs font-semibold text-[#84a9a9]">
            Isso soa familiar?
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white leading-[1.3] mb-10">
            Você já tentou a dieta low carb, a detox, a reeducação alimentar, o app de calorias... e nada ficou.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-left">
            {[
              {
                icon: "○",
                text: "Começa com tudo, fica 2 semanas firme, aí um jantar fora do plano vira desculpa pra abandonar tudo.",
              },
              {
                icon: "○",
                text: "Perde 4kg em um mês, recupera 6 em dois. Sente que o corpo não colabora não importa o que faça.",
              },
              {
                icon: "○",
                text: "Fica com culpa quando come algo \"proibido\" e com angústia quando tenta seguir um cardápio genérico que não tem nada a ver com a sua vida.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-[#252525] p-8 border border-gray-700">
                <span className="text-[#84a9a9] text-xl mb-4 block">{item.icon}</span>
                <p className="text-gray-300 font-light leading-relaxed text-sm">{item.text}</p>
              </div>
            ))}
          </div>

          <p className="text-gray-400 font-light text-lg leading-relaxed max-w-2xl mx-auto">
            O problema não é você. É que todos esses métodos foram feitos para uma versão idealizada de pessoa, e não para uma mulher com rotina cheia, vida real e um metabolismo que precisa ser entendido, e não combatido.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          3. MECANISMO O que faz o Método Reset funcionar quando o resto falhou
      ───────────────────────────────────────── */}
      <section className="py-24 px-6 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-3xl">
              <div className="inline-block border-b border-[#1A1A1A] pb-1 mb-6 uppercase tracking-[0.2em] text-xs font-semibold text-[#555]">
                Por que funciona
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-[#1A1A1A]">O Método Reset</h2>
              <p className="text-xl text-[#555555] font-light max-w-2xl">
                A maioria das dietas falha porque ignora sua vida real. O Método Reset funciona ao contrário: primeiro mapeamos sua rotina, seu metabolismo e sua relação com a comida. Só depois construímos o protocolo, que é feito pra você seguir, e não pra uma versão idealizada de você.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="md:col-span-2 h-[400px] bg-[#f0f0f0] relative overflow-hidden group">
              <Image
                src="/images/healthy_meal.png"
                alt="Refeição Saudável"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute bottom-0 left-0 p-10 text-white">
                <div className="uppercase tracking-[0.2em] text-xs font-semibold mb-3">Sem Restrições Severas</div>
                <h3 className="font-serif text-3xl font-bold mb-2">Resultados Sustentáveis</h3>
                <p className="font-light max-w-md">
                  Emagrecimento que funciona a longo prazo, comendo de forma inteligente o que se adapta a sua rotina.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF9F6] p-10 flex flex-col justify-center border border-gray-200">
              <span className="text-[#2F4F4F] font-serif text-5xl mb-6">01</span>
              <h3 className="font-serif text-2xl font-bold mb-4 text-[#1A1A1A]">Para todo tipo de mulher</h3>
              <p className="text-[#555555] font-light leading-relaxed">
                Rotinas corridas, mães, profissionais. O método se adapta à sua vida, e não o contrário.
              </p>
            </div>
          </div>

          {/* Os 3 Pilares revelados com mecanismo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "02",
                title: "Diagnóstico Real",
                desc: "Antes de qualquer cardápio, entendemos seu metabolismo, seus exames, seu sono, seus hábitos e sua rotina. Sem isso, qualquer plano é chute.",
              },
              {
                num: "03",
                title: "Protocolo Personalizado",
                desc: "Nada genérico. O plano alimentar é construído com o que você já come, o que você consegue comprar e o tempo que você tem. Funciona porque cabe na sua vida.",
              },
              {
                num: "04",
                title: "Sustentabilidade, Não Perfeição",
                desc: "O objetivo não é a dieta perfeita, é a alimentação que você consegue manter. Por isso os resultados ficam, mesmo depois do acompanhamento terminar.",
              },
            ].map((p, i) => (
              <div key={i} className="bg-[#FAF9F6] p-10 border border-gray-200">
                <span className="text-[#2F4F4F] font-serif text-4xl font-bold mb-4 block">{p.num}</span>
                <h4 className="font-serif text-xl font-bold mb-3 text-[#1A1A1A]">{p.title}</h4>
                <p className="text-[#555] font-light leading-relaxed text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          4. PROVA SOCIAL Tridimensional: número, físico, emocional
      ───────────────────────────────────────── */}
      <section className="py-24 px-6 bg-[#FAF9F6] border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl font-bold mb-4 text-[#1A1A1A]">Quem já passou por isso</h2>
            <div className="w-16 h-[1px] bg-[#2F4F4F] mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Depoimento 1 tridimensional: número + físico + emocional */}
            <div className="p-8 bg-white border border-gray-200 shadow-sm relative">
              <div className="absolute top-6 right-6 bg-[#2F4F4F] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                −10kg
              </div>
              <p className="font-serif text-xl leading-relaxed text-[#333333] mb-8 italic pt-8">
                "Não estou acreditando. Subi na balança e foram{" "}
                <strong className="font-bold not-italic">−10kg sem remédios</strong>. Minhas roupas antigas estão servindo de novo. O que mudou de verdade foi minha relação com a comida. Finalmente encontrei paz na alimentação."
              </p>
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-[#c9d8d8] rounded-full flex items-center justify-center text-[#2F4F4F] font-serif font-bold">
                  L
                </div>
                <div>
                  <p className="font-bold text-[#1A1A1A] text-sm uppercase tracking-wider">Laura, 34 anos</p>
                  <p className="text-xs text-gray-500 font-light">Paciente Método Reset · Acompanhamento Individual</p>
                </div>
              </div>
            </div>

            {/* Depoimento 2 */}
            <div className="p-8 bg-white border border-gray-200 shadow-sm relative md:mt-12">
              <div className="absolute top-6 right-6 bg-[#2F4F4F] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                −4kg
              </div>
              <p className="font-serif text-xl leading-relaxed text-[#333333] mb-8 italic pt-8">
                "Achei que meu metabolismo tinha parado de vez. Em poucas semanas minha energia mudou completamente, as medidas foram embora e o mais importante: <strong className="font-bold not-italic">estou comendo bem e não estou sofrendo</strong>. É a elegância de comer sem culpa."
              </p>
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-[#a3bebe] rounded-full flex items-center justify-center text-[#2F4F4F] font-serif font-bold">
                  D
                </div>
                <div>
                  <p className="font-bold text-[#1A1A1A] text-sm uppercase tracking-wider">Débora, 31 anos</p>
                  <p className="text-xs text-gray-500 font-light">Desafio 21 Dias</p>
                </div>
              </div>
            </div>

            {/* Depoimento 3 de tela de WhatsApp do linktree */}
            <div className="p-8 bg-white border border-gray-200 shadow-sm md:col-span-2">
              <p className="font-serif text-xl leading-relaxed text-[#333333] mb-8 italic">
                "Oi! Vim aqui te desejar feliz natal e um excelente ano novo. Fui me pesar e{" "}
                <strong className="font-bold not-italic">já to batendo 74kg, tava com 78kg</strong>. Meu Deus, tá sendo muito rápido. A estratégia do doce funcionou demais. Tenho mais energia e força na academia. Estou super feliz!"
              </p>
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-[#7da3a3] rounded-full flex items-center justify-center text-white font-serif font-bold">
                  I
                </div>
                <div>
                  <p className="font-bold text-[#1A1A1A] text-sm uppercase tracking-wider">Isaaa · Paciente</p>
                  <p className="text-xs text-gray-500 font-light">−4kg em poucas semanas · Método Reset</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          5. AUTORIDADE Credenciais reais + história de empatia
      ───────────────────────────────────────── */}
      <section className="py-24 px-6 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-[320px] flex-shrink-0">
            <div className="h-[380px] bg-[#ebebeb] relative overflow-hidden rounded-tl-[60px] rounded-br-[60px] shadow-xl">
              <Image
                src="/images/nutricionista.jpg"
                alt="Dra. Isabelle Motta"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex-1">
            <div className="inline-block border-b border-[#1A1A1A] pb-1 mb-6 uppercase tracking-[0.2em] text-xs font-semibold text-[#555]">
              Quem é a Isabelle
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-[#1A1A1A]">Dra. Isabelle Motta</h2>
            <p className="text-[#555] font-light leading-relaxed mb-6">
              Nutricionista clínica com foco em emagrecimento sustentável e saúde da mulher. Formada e especializada em nutrição funcional, atende mulheres há mais de 5 anos. São mães, profissionais e mulheres com rotinas impossíveis que achavam que emagrecer não era pra elas.
            </p>
            <p className="text-[#555] font-light leading-relaxed mb-10">
              Acredita firmemente que a nutrição eficaz não precisa ser punitiva, porque viu na prática que as pacientes que mais obtiveram resultados foram as que pararam de se encaixar em dietas genéricas e passaram a ter um protocolo construído em volta da vida delas.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { num: "+200", label: "Pacientes atendidas" },
                { num: "5+", label: "Anos de experiência clínica" },
                { num: "7 dias", label: "Garantia incondicional" },
              ].map((s, i) => (
                <div key={i} className="border-t border-gray-200 pt-4">
                  <div className="font-serif text-3xl font-bold text-[#2F4F4F]">{s.num}</div>
                  <div className="text-xs text-[#888] font-light mt-1 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          6. OFERTA Ancoragem + stack dimensionalizado + urgência
      ───────────────────────────────────────── */}
      <section id="oferta" className="py-32 px-6 bg-[#FAF9F6] border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-[#1A1A1A]">Escolha o Seu Caminho</h2>
            <div className="w-16 h-[1px] bg-[#2F4F4F] mx-auto mb-6"></div>
            <p className="text-xl text-[#555555] font-light max-w-2xl mx-auto">
              Seja no acompanhamento mais completo ou dando o primeiro passo hoje mesmo, o importante é sair do lugar.
            </p>
          </div>

          {/* Urgência contextual */}
          <div className="text-center mb-16">
            <div className="inline-block bg-[#fff8e1] border border-[#e6c97a] px-6 py-3 text-sm text-[#7a5c00] font-light">
              ⏳ O Desafio de 21 Dias está com vagas abertas para a turma atual. As inscrições fecham quando a turma estiver completa.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Card A: Consultoria Individual âncora de valor */}
            <div className="bg-white border border-gray-200 p-10 md:p-14 flex flex-col shadow-xl">
              <div className="uppercase tracking-[0.2em] text-xs font-semibold text-[#888] mb-4">Máxima Personalização</div>
              <h3 className="font-serif text-3xl font-bold mb-4 text-[#1A1A1A]">Consultoria Individual</h3>
              <p className="text-[#555555] font-light leading-relaxed mb-8">
                O mais alto nível de personalização. Um acompanhamento lado a lado com a Dra. Isabelle focando no seu metabolismo, na sua rotina e no seu protocolo. Exclusivo e construído só pra você.
              </p>
              <ul className="space-y-5 mb-12 flex-grow">
                {[
                  { t: "Avaliação metabólica completa", d: "Análise profunda do seu perfil, exames e histórico para entender o que realmente está impedindo o seu progresso." },
                  { t: "Plano alimentar 100% individualizado", d: "Criado com base no que você come, no que você consegue preparar e no tempo que você tem. Nada genérico." },
                  { t: "Acompanhamento contínuo com ajustes", d: "Consultas de retorno, adaptações semanais e suporte direto com a Dra. Isabelle enquanto o protocolo evolui." },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-[#333]">
                    <span className="text-[#2F4F4F] mt-1 flex-shrink-0">✦</span>
                    <div>
                      <p className="font-medium text-sm text-[#1A1A1A]">{item.t}</p>
                      <p className="font-light text-xs text-[#777] mt-1 leading-relaxed">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="w-full py-5 border border-[#2F4F4F] text-[#2F4F4F] text-center font-medium text-sm tracking-[0.1em] uppercase hover:bg-[#2F4F4F] hover:text-white transition-colors duration-300"
              >
                Agendar Horário
              </a>
            </div>

            {/* Card B: Desafio 21 Dias foco da conversão */}
            <div className="bg-[#1A1A1A] border border-[#2F4F4F] p-10 md:p-14 flex flex-col shadow-2xl relative">
              <div className="absolute top-0 right-0 bg-[#2F4F4F] px-5 py-2 text-white text-[10px] tracking-[0.2em] font-bold uppercase">
                Acesso Imediato
              </div>
              <div className="uppercase tracking-[0.2em] text-xs font-semibold text-[#84a9a9] mb-4">Ponto de Partida</div>
              <h3 className="font-serif text-3xl font-bold mb-4 text-white">Desafio Seca 21 Dias</h3>
              <p className="text-gray-400 font-light leading-relaxed mb-8">
                O ponto de partida ideal para quem quer sentir na prática o que o Método Reset entrega, sem investimento alto e com resultado real nos primeiros 21 dias.
              </p>

              {/* Stack dimensionalizado */}
              <ul className="space-y-5 mb-10 flex-grow">
                {[
                  {
                    t: "Cardápio prático",
                    d: "Sem ficar horas pensando 'o que vou comer hoje?'. Tudo planejado, com substituições para quem tem rotina real e não quer complicar.",
                  },

                  {
                    t: "Protocolo de aceleração metabólica",
                    d: "Estratégias práticas para ativar o metabolismo sem academia diária ou restrição radical. Simples o suficiente para aplicar hoje.",
                  },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-gray-300">
                    <span className="text-[#84a9a9] mt-1 flex-shrink-0">✦</span>
                    <div>
                      <p className="font-medium text-sm text-white">{item.t}</p>
                      <p className="font-light text-xs text-gray-500 mt-1 leading-relaxed">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Ancoragem de valor */}
              <div className="mb-6 border-t border-gray-700 pt-6">
                <p className="text-gray-500 text-xs font-light mb-1">
                  Método com valor especial por apenas:
                </p>
                <div className="font-serif text-5xl font-bold text-[#84a9a9] mt-2">R$ 59,90</div>
                <p className="text-gray-600 text-xs mt-2 font-light">Pagamento único · Acesso imediato</p>
              </div>

              <a
                href="#"
                className="w-full py-5 bg-[#2F4F4F] text-white text-center font-medium text-sm tracking-[0.1em] uppercase hover:bg-[#3d6666] transition-colors duration-300 mb-4"
              >
                Começar o Desafio Agora por R$ 59,90
              </a>
              <p className="text-center text-gray-600 text-xs font-light">✓ Garantia de 7 dias · Risco zero</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          7. GARANTIA Reforçada e integrada ao USP
      ───────────────────────────────────────── */}
      <section className="py-24 px-6 bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="w-16 h-16 mx-auto border border-[#2F4F4F] rounded-full flex items-center justify-center text-[#2F4F4F] mb-6">
            <span className="font-serif text-2xl font-bold">7</span>
          </div>
          <h3 className="font-serif text-2xl font-bold mb-4 text-[#1A1A1A]">Garantia Total de 7 Dias</h3>
          <p className="text-[#555555] font-light leading-relaxed text-lg max-w-2xl mb-4">
            Entre no Desafio. Teste o cardápio e aplique o protocolo. Se em 7 dias você achar que não é pra você, por qualquer motivo, basta pedir o reembolso. Sem burocracia, sem perguntas, sem julgamento.
          </p>
          <p className="text-[#888] font-light text-sm">
            Porque a Dra. Isabelle acredita no que entrega. O risco é todo dela.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          8. FAQ Objeções reais respondidas
      ───────────────────────────────────────── */}
      <section className="py-24 px-6 bg-[#FAF9F6] border-b border-gray-200">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl font-bold mb-4 text-[#1A1A1A]">Perguntas Frequentes</h2>
            <div className="w-16 h-[1px] bg-[#2F4F4F] mx-auto"></div>
          </div>

          <div className="space-y-0 divide-y divide-gray-200 border-t border-gray-200">
            {[
              {
                q: "Funciona pra mim com a minha rotina corrida?",
                a: "Esse é exatamente o ponto central do Método Reset. O cardápio e o protocolo são criados para funcionar dentro da sua vida, e não para uma versão idealizada de você com tempo livre e energia infinita. Se você tem 30 minutos pra cozinhar por dia, o protocolo respeita isso.",
              },
              {
                q: "Já tentei muita dieta e nunca funcionou. Por que seria diferente?",
                a: "Porque o Método Reset não é mais uma dieta. O diagnóstico antes do plano é o que muda tudo. Entender seu metabolismo, seu histórico e seus hábitos reais antes de sugerir qualquer mudança é essencial. Dietas genéricas falham porque ignoram quem você é. Isso não.",
              },
              {
                q: "O desafio de 21 dias é seguro sem acompanhamento presencial?",
                a: "Sim. O protocolo é desenvolvido pela Dra. Isabelle com base em princípios de nutrição clínica, sem restrições radicais ou cortes drásticos. Se precisar de acompanhamento individualizado, a consultoria está disponível.",
              },
              {
                q: "Vou ter tempo de seguir o cardápio durante a semana?",
                a: "O cardápio foi montado pensando nisso. Refeições simples, ingredientes acessíveis, substituições claras para quando a semana apertar. O objetivo é encaixar na sua vida, não criar mais uma obrigação no dia.",
              },
              {
                q: "Quanto tempo leva para ver resultado?",
                a: "Resultados variam de pessoa para pessoa e dependem de múltiplos fatores. Pacientes que seguiram o protocolo relataram perceber diferença já nas primeiras semanas em relação à energia, inchaço e disposição, antes mesmo da balança se mover. Resultados consistentes se consolidam ao longo do processo.",
              },
            ].map((item, i) => (
              <details key={i} className="group py-6 cursor-pointer">
                <summary className="flex items-center justify-between font-medium text-[#1A1A1A] text-base list-none">
                  <span>{item.q}</span>
                  <span className="text-[#2F4F4F] group-open:rotate-45 transition-transform duration-200 ml-4 flex-shrink-0 text-xl">+</span>
                </summary>
                <p className="mt-4 text-[#555] font-light leading-relaxed text-sm pr-8">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          9. CTA FINAL Encruzilhada + urgência + risco zero
      ───────────────────────────────────────── */}
      <section className="py-24 px-6 bg-[#1A1A1A]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6 leading-[1.3]">
            Você pode continuar tentando métodos que não foram feitos pra você. Ou pode começar hoje por R$59,90.
          </h2>
          <p className="text-gray-400 font-light text-lg mb-10 leading-relaxed">
            O Desafio de 21 Dias é o primeiro passo. Sem risco, sem compromisso longo, sem dieta maluca. Só 21 dias pra sentir a diferença na prática.
          </p>
          <a
            href="#"
            className="inline-block px-12 py-5 bg-[#2F4F4F] text-white font-medium text-[15px] tracking-[0.1em] uppercase hover:bg-[#3d6666] transition-colors duration-300 shadow-2xl mb-4"
          >
            Começar o Desafio Agora por R$ 59,90
          </a>
          <p className="text-gray-600 text-sm font-light">✓ Acesso imediato &nbsp;·&nbsp; ✓ Garantia de 7 dias &nbsp;·&nbsp; ✓ Risco zero</p>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          Footer
      ───────────────────────────────────────── */}
      <footer className="bg-[#111] text-white py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <div className="font-serif text-2xl font-bold italic tracking-wide mb-6">
            Dra. Isabelle Motta
          </div>
          <p className="text-xs text-gray-400 max-w-2xl font-light leading-relaxed mb-10">
            Aviso: Este produto não substitui o parecer médico profissional. Resultados individuais podem variar. Sempre consulte um profissional de saúde antes de iniciar qualquer programa alimentar.
          </p>
          <div className="w-full border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 uppercase tracking-widest">
            <span>© {new Date().getFullYear()} Dra. Isabelle Motta.</span>
            <span>Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
