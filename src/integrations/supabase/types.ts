export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      agendamentos: {
        Row: {
          agendado_por_ia: boolean | null
          atualizado_em: string | null
          clinica_id: string | null
          criado_em: string | null
          data_hora: string
          duracao_minutos: number | null
          id: string
          observacoes: string | null
          paciente_id: string | null
          procedimento: string
          status: string | null
          unidade_id: string | null
          valor: number | null
        }
        Insert: {
          agendado_por_ia?: boolean | null
          atualizado_em?: string | null
          clinica_id?: string | null
          criado_em?: string | null
          data_hora: string
          duracao_minutos?: number | null
          id?: string
          observacoes?: string | null
          paciente_id?: string | null
          procedimento: string
          status?: string | null
          unidade_id?: string | null
          valor?: number | null
        }
        Update: {
          agendado_por_ia?: boolean | null
          atualizado_em?: string | null
          clinica_id?: string | null
          criado_em?: string | null
          data_hora?: string
          duracao_minutos?: number | null
          id?: string
          observacoes?: string | null
          paciente_id?: string | null
          procedimento?: string
          status?: string | null
          unidade_id?: string | null
          valor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "agendamentos_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agendamentos_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agendamentos_unidade_id_fkey"
            columns: ["unidade_id"]
            isOneToOne: false
            referencedRelation: "unidades"
            referencedColumns: ["id"]
          },
        ]
      }
      clinic_staff: {
        Row: {
          clinica_id: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        Insert: {
          clinica_id: string
          created_at?: string
          id?: string
          role?: string
          user_id: string
        }
        Update: {
          clinica_id?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "clinic_staff_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      clinicas: {
        Row: {
          ativo: boolean | null
          atualizado_em: string | null
          criado_em: string | null
          endereco: string | null
          horario_abertura: string | null
          horario_fechamento: string | null
          id: string
          nome: string
          plano: string | null
          telefone: string | null
        }
        Insert: {
          ativo?: boolean | null
          atualizado_em?: string | null
          criado_em?: string | null
          endereco?: string | null
          horario_abertura?: string | null
          horario_fechamento?: string | null
          id?: string
          nome: string
          plano?: string | null
          telefone?: string | null
        }
        Update: {
          ativo?: boolean | null
          atualizado_em?: string | null
          criado_em?: string | null
          endereco?: string | null
          horario_abertura?: string | null
          horario_fechamento?: string | null
          id?: string
          nome?: string
          plano?: string | null
          telefone?: string | null
        }
        Relationships: []
      }
      configuracoes_ia: {
        Row: {
          atualizado_em: string | null
          clinica_id: string | null
          criado_em: string | null
          guardrails: string | null
          id: string
          parametros_negociacao: Json | null
          scripts_pnl: string | null
          tom_voz: string | null
        }
        Insert: {
          atualizado_em?: string | null
          clinica_id?: string | null
          criado_em?: string | null
          guardrails?: string | null
          id?: string
          parametros_negociacao?: Json | null
          scripts_pnl?: string | null
          tom_voz?: string | null
        }
        Update: {
          atualizado_em?: string | null
          clinica_id?: string | null
          criado_em?: string | null
          guardrails?: string | null
          id?: string
          parametros_negociacao?: Json | null
          scripts_pnl?: string | null
          tom_voz?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "configuracoes_ia_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: true
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      conversas: {
        Row: {
          clinica_id: string | null
          conteudo: string | null
          created_at: string | null
          direcao: string | null
          id: string
          paciente_nome: string | null
          paciente_telefone: string
          status: string | null
          tipo_mensagem: string | null
        }
        Insert: {
          clinica_id?: string | null
          conteudo?: string | null
          created_at?: string | null
          direcao?: string | null
          id?: string
          paciente_nome?: string | null
          paciente_telefone: string
          status?: string | null
          tipo_mensagem?: string | null
        }
        Update: {
          clinica_id?: string | null
          conteudo?: string | null
          created_at?: string | null
          direcao?: string | null
          id?: string
          paciente_nome?: string | null
          paciente_telefone?: string
          status?: string | null
          tipo_mensagem?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversas_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      Diagnosticos: {
        Row: {
          agendamentos_dia: number | null
          canais_agendamento: string | null
          cidade: string | null
          consultas_mensais: number | null
          created_at: string
          email: string | null
          especialidade: string | null
          estado: string | null
          "hemorragia_ estimada": number | null
          id: number
          medicos: number | null
          no_show_rate: number | null
          nome: string | null
          nome_clinica: string | null
          partner_id: string | null
          staff_agendamento: number | null
          ticket_medio: number | null
          unidades: number | null
          whatsapp: string | null
        }
        Insert: {
          agendamentos_dia?: number | null
          canais_agendamento?: string | null
          cidade?: string | null
          consultas_mensais?: number | null
          created_at?: string
          email?: string | null
          especialidade?: string | null
          estado?: string | null
          "hemorragia_ estimada"?: number | null
          id?: number
          medicos?: number | null
          no_show_rate?: number | null
          nome?: string | null
          nome_clinica?: string | null
          partner_id?: string | null
          staff_agendamento?: number | null
          ticket_medio?: number | null
          unidades?: number | null
          whatsapp?: string | null
        }
        Update: {
          agendamentos_dia?: number | null
          canais_agendamento?: string | null
          cidade?: string | null
          consultas_mensais?: number | null
          created_at?: string
          email?: string | null
          especialidade?: string | null
          estado?: string | null
          "hemorragia_ estimada"?: number | null
          id?: number
          medicos?: number | null
          no_show_rate?: number | null
          nome?: string | null
          nome_clinica?: string | null
          partner_id?: string | null
          staff_agendamento?: number | null
          ticket_medio?: number | null
          unidades?: number | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      fila_espera: {
        Row: {
          atualizado_em: string | null
          clinica_id: string | null
          criado_em: string | null
          id: string
          paciente_id: string | null
          procedimento: string
          score: number | null
          status: string | null
          tempo_espera_minutos: number | null
          ticket_estimado: number | null
          urgencia: string | null
        }
        Insert: {
          atualizado_em?: string | null
          clinica_id?: string | null
          criado_em?: string | null
          id?: string
          paciente_id?: string | null
          procedimento: string
          score?: number | null
          status?: string | null
          tempo_espera_minutos?: number | null
          ticket_estimado?: number | null
          urgencia?: string | null
        }
        Update: {
          atualizado_em?: string | null
          clinica_id?: string | null
          criado_em?: string | null
          id?: string
          paciente_id?: string | null
          procedimento?: string
          score?: number | null
          status?: string | null
          tempo_espera_minutos?: number | null
          ticket_estimado?: number | null
          urgencia?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fila_espera_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fila_espera_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          clinic_name: string
          created_at: string
          doctor_name: string | null
          id: string
          partner_id: string | null
          revenue_loss_estimated: number | null
          status: string | null
        }
        Insert: {
          clinic_name: string
          created_at?: string
          doctor_name?: string | null
          id?: string
          partner_id?: string | null
          revenue_loss_estimated?: number | null
          status?: string | null
        }
        Update: {
          clinic_name?: string
          created_at?: string
          doctor_name?: string | null
          id?: string
          partner_id?: string | null
          revenue_loss_estimated?: number | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      logs: {
        Row: {
          categoria: string
          clinica_id: string | null
          criado_em: string | null
          id: string
          mensagem: string
        }
        Insert: {
          categoria: string
          clinica_id?: string | null
          criado_em?: string | null
          id?: string
          mensagem: string
        }
        Update: {
          categoria?: string
          clinica_id?: string | null
          criado_em?: string | null
          id?: string
          mensagem?: string
        }
        Relationships: [
          {
            foreignKeyName: "logs_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      pacientes: {
        Row: {
          atualizado_em: string | null
          clinica_id: string | null
          criado_em: string | null
          email: string | null
          historico_faltas: number | null
          id: string
          nome: string
          telefone: string | null
          ticket_medio: number | null
        }
        Insert: {
          atualizado_em?: string | null
          clinica_id?: string | null
          criado_em?: string | null
          email?: string | null
          historico_faltas?: number | null
          id?: string
          nome: string
          telefone?: string | null
          ticket_medio?: number | null
        }
        Update: {
          atualizado_em?: string | null
          clinica_id?: string | null
          criado_em?: string | null
          email?: string | null
          historico_faltas?: number | null
          id?: string
          nome?: string
          telefone?: string | null
          ticket_medio?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pacientes_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          company_name: string | null
          created_at: string
          full_name: string | null
          id: string
          stripe_account_id: string | null
          stripe_status: string | null
        }
        Insert: {
          company_name?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          stripe_account_id?: string | null
          stripe_status?: string | null
        }
        Update: {
          company_name?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          stripe_account_id?: string | null
          stripe_status?: string | null
        }
        Relationships: []
      }
      sales_materials: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          file_url: string | null
          id: string
          title: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_url?: string | null
          id?: string
          title: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_url?: string | null
          id?: string
          title?: string
        }
        Relationships: []
      }
      unidades: {
        Row: {
          ativo: boolean | null
          clinica_id: string | null
          criado_em: string | null
          endereco: string | null
          id: string
          nome: string
          telefone: string | null
        }
        Insert: {
          ativo?: boolean | null
          clinica_id?: string | null
          criado_em?: string | null
          endereco?: string | null
          id?: string
          nome: string
          telefone?: string | null
        }
        Update: {
          ativo?: boolean | null
          clinica_id?: string | null
          criado_em?: string | null
          endereco?: string | null
          id?: string
          nome?: string
          telefone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "unidades_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_conexoes: {
        Row: {
          aguardando_resposta: number | null
          atualizado_em: string | null
          clinica_id: string | null
          conversas_finalizadas: number | null
          id: string
          instancia_id: string | null
          mensagens_hoje: number | null
          status: string | null
        }
        Insert: {
          aguardando_resposta?: number | null
          atualizado_em?: string | null
          clinica_id?: string | null
          conversas_finalizadas?: number | null
          id?: string
          instancia_id?: string | null
          mensagens_hoje?: number | null
          status?: string | null
        }
        Update: {
          aguardando_resposta?: number | null
          atualizado_em?: string | null
          clinica_id?: string | null
          conversas_finalizadas?: number | null
          id?: string
          instancia_id?: string | null
          mensagens_hoje?: number | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_conexoes_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: true
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      user_clinica_ids: { Args: { _user_id: string }; Returns: string[] }
    }
    Enums: {
      app_role: "admin" | "user"
      status_pipeline:
        | "novo"
        | "contatado"
        | "qualificado"
        | "proposta"
        | "fechado"
        | "perdido"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      status_pipeline: [
        "novo",
        "contatado",
        "qualificado",
        "proposta",
        "fechado",
        "perdido",
      ],
    },
  },
} as const
