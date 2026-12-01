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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      agendamentos: {
        Row: {
          agendado_por_ia: boolean
          clinica_id: string
          criado_em: string
          data_hora: string
          duracao_minutos: number | null
          id: string
          observacoes: string | null
          paciente_id: string | null
          procedimento: string
          status: Database["public"]["Enums"]["agendamento_status"]
          updated_at: string
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          agendado_por_ia?: boolean
          clinica_id: string
          criado_em?: string
          data_hora: string
          duracao_minutos?: number | null
          id?: string
          observacoes?: string | null
          paciente_id?: string | null
          procedimento: string
          status?: Database["public"]["Enums"]["agendamento_status"]
          updated_at?: string
          valor?: number | null
        }
        Update: {
          agendado_por_ia?: boolean
          clinica_id?: string
          criado_em?: string
          data_hora?: string
          duracao_minutos?: number | null
          id?: string
          observacoes?: string | null
          paciente_id?: string | null
          procedimento?: string
          status?: Database["public"]["Enums"]["agendamento_status"]
          updated_at?: string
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
        ]
      }
      clinic_data_points: {
        Row: {
          agendamentos_dia: number
          auto_fills_cancellations: boolean | null
          canais_agendamento: string[] | null
          clinica_id: string | null
          consultas_mensais: number | null
          created_at: string
          id: string
          investimento_marketing: number | null
          medicos: number
          no_show_rate: number | null
          predicts_no_show: boolean | null
          prospect_id: string | null
          responds_in_30s: boolean | null
          staff_agendamento: number | null
          ticket_medio: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agendamentos_dia?: number
          auto_fills_cancellations?: boolean | null
          canais_agendamento?: string[] | null
          clinica_id?: string | null
          consultas_mensais?: number | null
          created_at?: string
          id?: string
          investimento_marketing?: number | null
          medicos?: number
          no_show_rate?: number | null
          predicts_no_show?: boolean | null
          prospect_id?: string | null
          responds_in_30s?: boolean | null
          staff_agendamento?: number | null
          ticket_medio?: number
          updated_at?: string
        }
        Update: {
          agendamentos_dia?: number
          auto_fills_cancellations?: boolean | null
          canais_agendamento?: string[] | null
          clinica_id?: string | null
          consultas_mensais?: number | null
          created_at?: string
          id?: string
          investimento_marketing?: number | null
          medicos?: number
          no_show_rate?: number | null
          predicts_no_show?: boolean | null
          prospect_id?: string | null
          responds_in_30s?: boolean | null
          staff_agendamento?: number | null
          ticket_medio?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clinic_data_points_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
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
        ComputedFields: never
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
          ativo: boolean
          created_at: string
          endereco: string | null
          horario_abertura: string | null
          horario_fechamento: string | null
          id: string
          nome: string
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          endereco?: string | null
          horario_abertura?: string | null
          horario_fechamento?: string | null
          id?: string
          nome: string
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          endereco?: string | null
          horario_abertura?: string | null
          horario_fechamento?: string | null
          id?: string
          nome?: string
          telefone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      configuracoes_ia: {
        Row: {
          clinica_id: string
          created_at: string
          guardrails: string | null
          id: string
          scripts_pnl: string | null
          tom_voz: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          clinica_id: string
          created_at?: string
          guardrails?: string | null
          id?: string
          scripts_pnl?: string | null
          tom_voz?: string | null
          updated_at?: string
        }
        Update: {
          clinica_id?: string
          created_at?: string
          guardrails?: string | null
          id?: string
          scripts_pnl?: string | null
          tom_voz?: string | null
          updated_at?: string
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
      Diagnosticos: {
        Row: {
          annual_loss: number | null
          clinic_name: string | null
          created_at: string
          id: string
          lead_id: string | null
          monthly_loss: number | null
          partner_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          annual_loss?: number | null
          clinic_name?: string | null
          created_at?: string
          id?: string
          lead_id?: string | null
          monthly_loss?: number | null
          partner_id?: string | null
          status?: string | null
        }
        Update: {
          annual_loss?: number | null
          clinic_name?: string | null
          created_at?: string
          id?: string
          lead_id?: string | null
          monthly_loss?: number | null
          partner_id?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "Diagnosticos_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      diagnostics_results: {
        Row: {
          clinica_id: string | null
          created_at: string
          data_point_id: string | null
          desperdicio_marketing: number | null
          faturamento_atual: number | null
          faturamento_potencial: number | null
          governance_score: number | null
          hemorragia_anual: number | null
          hemorragia_diaria: number | null
          hemorragia_ltv: number | null
          hemorragia_mensal: number | null
          horas_ociosas_mes: number | null
          id: string
          prospect_id: string | null
          recuperavel: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          created_at?: string
          data_point_id?: string | null
          desperdicio_marketing?: number | null
          faturamento_atual?: number | null
          faturamento_potencial?: number | null
          governance_score?: number | null
          hemorragia_anual?: number | null
          hemorragia_diaria?: number | null
          hemorragia_ltv?: number | null
          hemorragia_mensal?: number | null
          horas_ociosas_mes?: number | null
          id?: string
          prospect_id?: string | null
          recuperavel?: number | null
          updated_at?: string
        }
        Update: {
          clinica_id?: string | null
          created_at?: string
          data_point_id?: string | null
          desperdicio_marketing?: number | null
          faturamento_atual?: number | null
          faturamento_potencial?: number | null
          governance_score?: number | null
          hemorragia_anual?: number | null
          hemorragia_diaria?: number | null
          hemorragia_ltv?: number | null
          hemorragia_mensal?: number | null
          horas_ociosas_mes?: number | null
          id?: string
          prospect_id?: string | null
          recuperavel?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnostics_results_data_point_id_fkey"
            columns: ["data_point_id"]
            isOneToOne: false
            referencedRelation: "clinic_data_points"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "diagnostics_results_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      fila_espera: {
        Row: {
          clinica_id: string
          created_at: string
          id: string
          paciente_id: string | null
          procedimento: string
          score: number | null
          status: Database["public"]["Enums"]["fila_status"]
          tempo_espera_minutos: number | null
          ticket_estimado: number | null
          updated_at: string
          urgencia: Database["public"]["Enums"]["fila_urgencia"]
        }
        ComputedFields: never
        Insert: {
          clinica_id: string
          created_at?: string
          id?: string
          paciente_id?: string | null
          procedimento: string
          score?: number | null
          status?: Database["public"]["Enums"]["fila_status"]
          tempo_espera_minutos?: number | null
          ticket_estimado?: number | null
          updated_at?: string
          urgencia?: Database["public"]["Enums"]["fila_urgencia"]
        }
        Update: {
          clinica_id?: string
          created_at?: string
          id?: string
          paciente_id?: string | null
          procedimento?: string
          score?: number | null
          status?: Database["public"]["Enums"]["fila_status"]
          tempo_espera_minutos?: number | null
          ticket_estimado?: number | null
          updated_at?: string
          urgencia?: Database["public"]["Enums"]["fila_urgencia"]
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
          company_name: string | null
          conversions: number | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          partner_id: string | null
          phone: string | null
          revenue_generated: number | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          conversions?: number | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          partner_id?: string | null
          phone?: string | null
          revenue_generated?: number | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          company_name?: string | null
          conversions?: number | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          partner_id?: string | null
          phone?: string | null
          revenue_generated?: number | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      logs: {
        Row: {
          categoria: string
          clinica_id: string
          criado_em: string
          id: string
          mensagem: string
        }
        ComputedFields: never
        Insert: {
          categoria: string
          clinica_id: string
          criado_em?: string
          id?: string
          mensagem: string
        }
        Update: {
          categoria?: string
          clinica_id?: string
          criado_em?: string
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
          clinica_id: string
          created_at: string
          email: string | null
          historico_faltas: number
          id: string
          nome: string
          telefone: string | null
          ultima_consulta: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          clinica_id: string
          created_at?: string
          email?: string | null
          historico_faltas?: number
          id?: string
          nome: string
          telefone?: string | null
          ultima_consulta?: string | null
          updated_at?: string
        }
        Update: {
          clinica_id?: string
          created_at?: string
          email?: string | null
          historico_faltas?: number
          id?: string
          nome?: string
          telefone?: string | null
          ultima_consulta?: string | null
          updated_at?: string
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
      partners: {
        Row: {
          category: string | null
          city: string | null
          commission_pending: number | null
          company_name: string | null
          conversions: number | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          is_approved: boolean | null
          leads_generated: number | null
          notes: string | null
          partner_id: string | null
          phone: string | null
          ref_link: string | null
          revenue_generated: number | null
          roi_campaigns: number | null
          role: string | null
          state: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          city?: string | null
          commission_pending?: number | null
          company_name?: string | null
          conversions?: number | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          is_approved?: boolean | null
          leads_generated?: number | null
          notes?: string | null
          partner_id?: string | null
          phone?: string | null
          ref_link?: string | null
          revenue_generated?: number | null
          roi_campaigns?: number | null
          role?: string | null
          state?: string | null
          status?: string | null
        }
        Update: {
          category?: string | null
          city?: string | null
          commission_pending?: number | null
          company_name?: string | null
          conversions?: number | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          is_approved?: boolean | null
          leads_generated?: number | null
          notes?: string | null
          partner_id?: string | null
          phone?: string | null
          ref_link?: string | null
          revenue_generated?: number | null
          roi_campaigns?: number | null
          role?: string | null
          state?: string | null
          status?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          category: string | null
          company_name: string | null
          created_at: string
          full_name: string | null
          id: string
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          category?: string | null
          company_name?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          status?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          category?: string | null
          company_name?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      prospects: {
        Row: {
          cidade: string | null
          clinica_id: string | null
          created_at: string
          email: string
          especialidade: string | null
          estado: string | null
          id: string
          nome: string
          nome_clinica: string | null
          telefone: string | null
          unidades: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          clinica_id?: string | null
          created_at?: string
          email: string
          especialidade?: string | null
          estado?: string | null
          id?: string
          nome: string
          nome_clinica?: string | null
          telefone?: string | null
          unidades?: number | null
          updated_at?: string
        }
        Update: {
          cidade?: string | null
          clinica_id?: string | null
          created_at?: string
          email?: string
          especialidade?: string | null
          estado?: string | null
          id?: string
          nome?: string
          nome_clinica?: string | null
          telefone?: string | null
          unidades?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_conexoes: {
        Row: {
          aguardando_resposta: number
          clinica_id: string
          conversas_finalizadas: number
          created_at: string
          id: string
          mensagens_hoje: number
          qr_code: string | null
          status: Database["public"]["Enums"]["whatsapp_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aguardando_resposta?: number
          clinica_id: string
          conversas_finalizadas?: number
          created_at?: string
          id?: string
          mensagens_hoje?: number
          qr_code?: string | null
          status?: Database["public"]["Enums"]["whatsapp_status"]
          updated_at?: string
        }
        Update: {
          aguardando_resposta?: number
          clinica_id?: string
          conversas_finalizadas?: number
          created_at?: string
          id?: string
          mensagens_hoje?: number
          qr_code?: string | null
          status?: Database["public"]["Enums"]["whatsapp_status"]
          updated_at?: string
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
      get_user_primary_clinic: { Args: { _user_id: string }; Returns: string }
      has_clinic_access: {
        Args: { _clinica_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      agendamento_status:
        | "confirmado"
        | "pendente"
        | "em_andamento"
        | "concluido"
        | "cancelado"
        | "realizado"
      app_role: "super_admin" | "admin" | "user"
      fila_status: "aguardando" | "contatado" | "agendado" | "desistiu"
      fila_urgencia: "baixa" | "media" | "alta" | "critica"
      whatsapp_status: "desconectado" | "conectando" | "conectado"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      agendamento_status: [
        "confirmado",
        "pendente",
        "em_andamento",
        "concluido",
        "cancelado",
        "realizado",
      ],
      app_role: ["super_admin", "admin", "user"],
      fila_status: ["aguardando", "contatado", "agendado", "desistiu"],
      fila_urgencia: ["baixa", "media", "alta", "critica"],
      whatsapp_status: ["desconectado", "conectando", "conectado"],
    },
  },
} as const
