import { z } from "zod";

export const contatoSchema = z.object({
  nome: z
    .string()
    .min(3, "Nome deve ter no mínimo 3 caracteres")
    .max(100, "Nome muito longo"),
  email: z.string().email("Email inválido").min(1, "Email é obrigatório"),
  telefone: z
    .string()
    .min(10, "Telefone inválido")
    .regex(/^[\d\s()+-]+$/, "Formato de telefone inválido"),
  assunto: z.string().min(1, "Selecione um assunto"),
  mensagem: z
    .string()
    .min(10, "Mensagem deve ter no mínimo 10 caracteres")
    .max(1000, "Mensagem muito longa"),
});

export type ContatoFormData = z.infer<typeof contatoSchema>;