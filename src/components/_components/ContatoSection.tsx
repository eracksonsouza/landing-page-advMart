"use client";

import { useFormState, useFormStatus } from "react-dom";
import { enviarContato } from "@/app/actions/contato.action";
import { useEffect, useRef } from "react";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-[#C3B382] hover:bg-[#b5a372] text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {pending ? (
        <>
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Enviando...
        </>
      ) : (
        "Enviar Mensagem"
      )}
    </button>
  );
}

export default function ContatoSection() {
  const [state, formAction] = useFormState(enviarContato, null);
  const formRef = useRef<HTMLFormElement>(null);

  // Resetar formulário após sucesso
  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state?.success]);

  return (
    <section id="contato" className="min-h-screen bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Título */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Fale Conosco
          </h2>
          <div className="w-24 h-1 bg-[#C3B382] mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Entre em contato para uma consulta jurídica personalizada
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Formulário */}
          <div>
            <form ref={formRef} action={formAction} className="space-y-6">
              {/* Mensagem de Feedback */}
              {state?.message && (
                <div
                  className={`p-4 rounded-lg border ${
                    state.success
                      ? "bg-green-50 border-green-200 text-green-800"
                      : "bg-red-50 border-red-200 text-red-800"
                  }`}
                  role="alert"
                >
                  {state.message}
                </div>
              )}

              {/* Nome */}
              <div>
                <label
                  htmlFor="nome"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Nome Completo *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C3B382] focus:border-transparent outline-none transition text-gray-900"
                  placeholder="Seu nome completo"
                  aria-invalid={state?.errors?.nome ? "true" : "false"}
                  aria-describedby={
                    state?.errors?.nome ? "nome-error" : undefined
                  }
                />
                {state?.errors?.nome && (
                  <p id="nome-error" className="text-red-500 text-sm mt-1">
                    {state.errors.nome[0]}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 font-medium mb-2"
                >
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C3B382] focus:border-transparent outline-none transition text-gray-900"
                  placeholder="seu@email.com"
                  aria-invalid={state?.errors?.email ? "true" : "false"}
                  aria-describedby={
                    state?.errors?.email ? "email-error" : undefined
                  }
                />
                {state?.errors?.email && (
                  <p id="email-error" className="text-red-500 text-sm mt-1">
                    {state.errors.email[0]}
                  </p>
                )}
              </div>

              {/* Telefone */}
              <div>
                <label
                  htmlFor="telefone"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Telefone *
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C3B382] focus:border-transparent outline-none transition text-gray-900"
                  placeholder="(00) 00000-0000"
                  aria-invalid={state?.errors?.telefone ? "true" : "false"}
                  aria-describedby={
                    state?.errors?.telefone ? "telefone-error" : undefined
                  }
                />
                {state?.errors?.telefone && (
                  <p id="telefone-error" className="text-red-500 text-sm mt-1">
                    {state.errors.telefone[0]}
                  </p>
                )}
              </div>

              {/* Assunto */}
              <div>
                <label
                  htmlFor="assunto"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Assunto *
                </label>
                <select
                  id="assunto"
                  name="assunto"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C3B382] focus:border-transparent outline-none transition text-gray-900"
                  aria-invalid={state?.errors?.assunto ? "true" : "false"}
                  aria-describedby={
                    state?.errors?.assunto ? "assunto-error" : undefined
                  }
                >
                  <option value="">Selecione o assunto</option>
                  <option value="civil">Direito Civil</option>
                  <option value="trabalhista">Direito Trabalhista</option>
                  <option value="tributario">Direito Tributário</option>
                  <option value="empresarial">Direito Empresarial</option>
                  <option value="consumidor">Direito do Consumidor</option>
                  <option value="imobiliario">Direito Imobiliário</option>
                  <option value="outro">Outro</option>
                </select>
                {state?.errors?.assunto && (
                  <p id="assunto-error" className="text-red-500 text-sm mt-1">
                    {state.errors.assunto[0]}
                  </p>
                )}
              </div>

              {/* Mensagem */}
              <div>
                <label
                  htmlFor="mensagem"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Mensagem *
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C3B382] focus:border-transparent outline-none transition text-gray-900 resize-none"
                  placeholder="Descreva sua situação..."
                  aria-invalid={state?.errors?.mensagem ? "true" : "false"}
                  aria-describedby={
                    state?.errors?.mensagem ? "mensagem-error" : undefined
                  }
                />
                {state?.errors?.mensagem && (
                  <p id="mensagem-error" className="text-red-500 text-sm mt-1">
                    {state.errors.mensagem[0]}
                  </p>
                )}
              </div>

              {/* Botão Submit */}
              <SubmitButton />
            </form>
          </div>

          {/* Informações de Contato */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Informações de Contato
              </h3>

              <div className="space-y-6">
                {/* Endereço */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C3B382] rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Endereço
                    </h4>
                    <p className="text-gray-600">
                      Av. Principal, 123 - Centro
                      <br />
                      São Paulo - SP, 01000-000
                    </p>
                  </div>
                </div>

                {/* Telefone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C3B382] rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Telefone
                    </h4>
                    <p className="text-gray-600">(11) 1234-5678</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C3B382] rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">E-mail</h4>
                    <p className="text-gray-600">contato@escritorio.com.br</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-3">
                Atendimento WhatsApp
              </h4>
              <p className="text-gray-600 mb-4">
                Precisa de atendimento rápido? Fale conosco pelo WhatsApp!
              </p>
              <a
                href="https://wa.me/5511987654321"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
