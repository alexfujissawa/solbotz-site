import React, { useState } from 'react';
import { Standard } from '@typebot.io/react';

interface Props {
  whatsappNumber?: string;
  typebotUrl?: string;
  typebotId?: string;
  typebotApiHost?: string;
  defaultMessage?: string;
}

function extractTypebotSlug(url: string): string {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    return parsed.pathname.replace(/^\/+|\/+$/g, '');
  } catch {
    return url.replace(/^\/+|\/+$/g, '');
  }
}

/**
 * Floating SolBotz support widget. Renders the Typebot qualification flow in
 * Shadow DOM via `@typebot.io/react` when configured, falling back to WhatsApp otherwise.
 */
export default function WhatsAppTypebotWidget({
  whatsappNumber = '819081860693',
  typebotUrl = '',
  typebotId = '',
  typebotApiHost = '',
  defaultMessage = 'Olá! Na SolBotz, vocês aplicam IA e automação para eliminar gargalos e devolver tempo e lucro para o empresário. Gostaria de entender: como vocês podem automatizar e otimizar os processos da minha empresa hoje?',
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const resolvedTypebotId = typebotId.trim() || extractTypebotSlug(typebotUrl.trim());
  const hasTypebot = Boolean(resolvedTypebotId);
  const encodedMessage = encodeURIComponent(defaultMessage);
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodedMessage}`;

  const toggleWidget = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) setHasOpened(true);
      return next;
    });
  };

  const buttonClasses = hasTypebot
    ? 'group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#0F1E3D] hover:bg-[#1D4ED8] border border-[#38BDF8]/50 text-[#38BDF8] shadow-[0_0_30px_rgba(56,189,248,0.28)] hover:shadow-[0_0_40px_rgba(56,189,248,0.45)] transition-all duration-300 hover:scale-110 focus:outline-none'
    : 'group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_45px_rgba(16,185,129,0.6)] transition-all duration-300 hover:scale-110 focus:outline-none';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {hasTypebot && hasOpened && (
        <div
          className={
            isOpen
              ? 'mb-4 w-[calc(100vw-2rem)] sm:w-[400px] rounded-2xl bg-[#070E1D] border border-[#1E3A5F] shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden text-white'
              : 'hidden'
          }
        >
          <div className="px-4 py-3 bg-[#0F1E3D] border-b border-[#1E3A5F] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="/solbotz.jpeg"
                  alt="SolBotz AI"
                  className="w-9 h-9 rounded-xl object-cover border border-[#38BDF8]/40"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#38BDF8] border-2 border-[#0F1E3D] animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Agente SolBotz</h4>
                <p className="text-[11px] text-[#38BDF8] font-medium">Online agora • Diagnóstico rápido</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {typebotUrl && (
                <a
                  href={typebotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Abrir atendimento em nova aba"
                  title="Abrir em nova aba"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 3h7v7m0-7L10 14m-4-7H4a1 1 0 00-1 1v11a1 1 0 001 1h11a1 1 0 001-1v-2"
                    />
                  </svg>
                </a>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Fechar"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="w-full h-[520px] max-h-[70vh] bg-[#070E1D]">
            <Standard
              typebot={resolvedTypebotId}
              {...(typebotApiHost ? { apiHost: typebotApiHost } : {})}
              style={{ width: '100%', height: '100%', display: 'block' }}
            />
          </div>
        </div>
      )}

      {isOpen && !hasTypebot && (
        <div className="mb-4 w-80 sm:w-88 rounded-2xl bg-[#0f1015]/95 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl p-5 text-white animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="/solbotz.jpeg"
                  alt="SolBotz AI"
                  className="w-10 h-10 rounded-xl object-cover border border-blue-500/30"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0f1015] animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Agente SolBotz</h4>
                <p className="text-[11px] text-emerald-400 font-medium">Online agora • Resposta imediata</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Fechar"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="text-xs text-gray-300 mb-4 leading-relaxed font-light space-y-2">
            <p>
              Na <strong className="text-white font-medium">SolBotz</strong>, aplicamos IA e automação para criar sistemas que atendem clientes, gerenciam processos e resolvem gargalos operacionais 24 horas por dia em piloto automático. Basicamente, devolvemos tempo e lucro para o empresário.
            </p>
            <p className="text-emerald-400 font-medium">
              Qual é o maior gargalo ou processo que você gostaria de destravar hoje?
            </p>
          </div>

          <div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-all duration-200 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:scale-[1.02]"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>Conversar pelo WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={toggleWidget}
        className={buttonClasses}
        aria-label="Atendimento via WhatsApp ou Typebot"
      >
        {hasTypebot ? (
          <>
            <span className="absolute -inset-1 rounded-full bg-[#38BDF8]/20 blur-md group-hover:bg-[#38BDF8]/35 transition duration-300 pointer-events-none" />
            <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-[#38BDF8] border-2 border-[#070E1D] animate-ping pointer-events-none" />
            <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-[#38BDF8] border-2 border-[#070E1D] pointer-events-none" />
            {isOpen ? (
              <svg className="w-6 h-6 relative z-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7 relative z-10 transition-transform duration-300 group-hover:scale-105" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            )}
          </>
        ) : (
          <>
            <span className="absolute -inset-1 rounded-full bg-emerald-500/30 blur-md group-hover:bg-emerald-500/50 transition duration-300 pointer-events-none" />
            <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#070708] animate-ping pointer-events-none" />
            <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#070708] pointer-events-none" />
            <svg className="w-7 h-7 relative z-10 transition-transform duration-300 group-hover:rotate-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
          </>
        )}
      </button>
    </div>
  );
}
