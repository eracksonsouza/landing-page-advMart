'use server'

import { contatoSchema, type ContatoFormData } from '@/lib/schemas/contato.schema'

export type FormState = {
  success: boolean
  message: string
  errors?: Record<string, string[]>
}

export async function enviarContato(
  prevState: FormState | null,
  formData: FormData
): Promise<FormState> {
  try {
    const data = {
      nome: formData.get('nome') as string,
      email: formData.get('email') as string,
      telefone: formData.get('telefone') as string,
      assunto: formData.get('assunto') as string,
      mensagem: formData.get('mensagem') as string,
    }

    const validatedFields = contatoSchema.safeParse(data)

    if (!validatedFields.success) {
      return {
        success: false,
        message: 'Erro na validação dos campos',
        errors: validatedFields.error.flatten().fieldErrors,
      }
    }

    console.log('Dados validados:', validatedFields.data)

    await new Promise(resolve => setTimeout(resolve, 1000))

    return {
      success: true,
      message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.',
    }
  } catch (error) {
    console.error('Erro ao enviar formulário:', error)
    return {
      success: false,
      message: 'Erro ao enviar mensagem. Tente novamente mais tarde.',
    }
  }
}