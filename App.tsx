import React, { useState } from 'react';
import { PHASE_DATA } from './constants';
import { PhaseCard } from './components/PhaseCard';
import { AlertTriangle, CheckCircle2, Link2, Sparkles } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-black text-neutral-200 selection:bg-amber-500/30 selection:text-amber-200 pb-20">
      
      {/* Hero Header */}
      <header className="relative w-full border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
             {/* Logo Placeholder / Brand */}
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.5)]">
               <span className="font-bold text-black text-xl">W</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-wide">WOCA WEEK</h1>
              <p className="text-[10px] text-amber-400 uppercase tracking-[0.2em]">Guia de Rastreamento UTM</p>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-12 px-4 sm:px-6 lg:px-8">
        
        {/* Intro / Context */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 border border-neutral-800 mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-neutral-300">Planejamento Oficial de Campanhas</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Estrutura de <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">URLs Parametrizadas</span>
          </h2>
          <p className="text-lg text-neutral-400 leading-relaxed">
            Este guia contém todas as tags UTM necessárias para o rastreamento das duas fases da Woca Week.
            Utilize as tabelas abaixo para configurar seus disparos de E-mail, WhatsApp e tráfego pago.
          </p>
        </div>

        {/* Global Alert / Shortener Notice */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="relative group overflow-hidden rounded-2xl bg-gradient-to-r from-neutral-900 to-neutral-950 border border-neutral-800 p-6 md:p-8">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Link2 className="w-32 h-32 text-amber-500 rotate-12" />
            </div>
            
            <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-start">
              <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.1)]">
                <Link2 className="w-8 h-8 text-amber-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  Atenção: Encurtador de Links
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed mb-4">
                  Para os canais <span className="text-white font-medium">WhatsApp</span>, <span className="text-white font-medium">Live (Chat)</span> e <span className="text-white font-medium">Comercial</span>, 
                  as URLs parametrizadas <strong>devem ser encurtadas</strong> utilizando o <strong>Short.io</strong> antes do envio. 
                  A estrutura padrão deve ser <span className="text-amber-400 font-mono">woca.short.gy/(slug)</span> para manter a estética da mensagem e a confiança do usuário.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-neutral-800/50 border border-neutral-700/50">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span className="text-xs text-neutral-300">woca.short.gy/oferta</span>
                  </div>
                   <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-neutral-800/50 border border-neutral-700/50 opacity-50 line-through">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span className="text-xs text-neutral-500">site.com/?utm_source=...</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Phase Content */}
        <div className="space-y-24">
          {PHASE_DATA.map((phase) => (
            <PhaseCard key={phase.id} phase={phase} />
          ))}
        </div>

      </main>

      <footer className="mt-32 border-t border-neutral-900 bg-black py-12 text-center">
        <p className="text-neutral-600 text-sm">
          &copy; 2024 Woca Week Campaign Strategy. 
          <br className="md:hidden"/> Uso interno.
        </p>
      </footer>
    </div>
  );
}

export default App;