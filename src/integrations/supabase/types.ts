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
      abastecimentos: {
        Row: {
          combustivel: string | null
          comprovante_path: string | null
          consumo_medio: number | null
          created_at: string
          created_by: string | null
          custo_por_km: number | null
          data: string
          fatura_id: string | null
          fechamento_id: string | null
          forma_pagamento_operacional: string | null
          grupo_id: string | null
          hora: string | null
          id: string
          km_atual: number
          km_percorridos: number | null
          litros: number
          motorista_id: string | null
          observacoes: string | null
          posto: string | null
          updated_at: string
          valor_litro: number
          valor_total: number
          veiculo_id: string
          viagem_id: string | null
        }
        ComputedFields: never
        Insert: {
          combustivel?: string | null
          comprovante_path?: string | null
          consumo_medio?: number | null
          created_at?: string
          created_by?: string | null
          custo_por_km?: number | null
          data: string
          fatura_id?: string | null
          fechamento_id?: string | null
          forma_pagamento_operacional?: string | null
          grupo_id?: string | null
          hora?: string | null
          id?: string
          km_atual: number
          km_percorridos?: number | null
          litros: number
          motorista_id?: string | null
          observacoes?: string | null
          posto?: string | null
          updated_at?: string
          valor_litro: number
          valor_total: number
          veiculo_id: string
          viagem_id?: string | null
        }
        Update: {
          combustivel?: string | null
          comprovante_path?: string | null
          consumo_medio?: number | null
          created_at?: string
          created_by?: string | null
          custo_por_km?: number | null
          data?: string
          fatura_id?: string | null
          fechamento_id?: string | null
          forma_pagamento_operacional?: string | null
          grupo_id?: string | null
          hora?: string | null
          id?: string
          km_atual?: number
          km_percorridos?: number | null
          litros?: number
          motorista_id?: string | null
          observacoes?: string | null
          posto?: string | null
          updated_at?: string
          valor_litro?: number
          valor_total?: number
          veiculo_id?: string
          viagem_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "abastecimentos_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "faturas_fornecedor"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "abastecimentos_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "abastecimentos_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "abastecimentos_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "abastecimentos_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      alertas_externos_fila: {
        Row: {
          criado_em: string
          erro: string | null
          id: number
          notificacao_id: string
          processado_em: string | null
          tentativas: number
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          erro?: string | null
          id?: number
          notificacao_id: string
          processado_em?: string | null
          tentativas?: number
        }
        Update: {
          criado_em?: string
          erro?: string | null
          id?: number
          notificacao_id?: string
          processado_em?: string | null
          tentativas?: number
        }
        Relationships: []
      }
      avisos: {
        Row: {
          assunto: string
          categoria: string
          created_at: string
          created_by: string
          id: string
          mensagem: string
          motorista_id: string | null
          status: string
          updated_at: string
          veiculo_id: string | null
          viagem_id: string | null
        }
        ComputedFields: never
        Insert: {
          assunto: string
          categoria?: string
          created_at?: string
          created_by: string
          id?: string
          mensagem: string
          motorista_id?: string | null
          status?: string
          updated_at?: string
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Update: {
          assunto?: string
          categoria?: string
          created_at?: string
          created_by?: string
          id?: string
          mensagem?: string
          motorista_id?: string | null
          status?: string
          updated_at?: string
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "avisos_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avisos_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avisos_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      avisos_mensagens: {
        Row: {
          autor_id: string | null
          aviso_id: string
          created_at: string
          id: string
          mensagem: string
        }
        ComputedFields: never
        Insert: {
          autor_id?: string | null
          aviso_id: string
          created_at?: string
          id?: string
          mensagem: string
        }
        Update: {
          autor_id?: string | null
          aviso_id?: string
          created_at?: string
          id?: string
          mensagem?: string
        }
        Relationships: [
          {
            foreignKeyName: "avisos_mensagens_aviso_id_fkey"
            columns: ["aviso_id"]
            isOneToOne: false
            referencedRelation: "avisos"
            referencedColumns: ["id"]
          },
        ]
      }
      centros_custo: {
        Row: {
          ativo: boolean
          created_at: string
          created_by: string | null
          descricao: string | null
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      checklists: {
        Row: {
          agua_radiador_ok: boolean | null
          combustivel_pct: number | null
          created_at: string
          created_by: string | null
          foto_url: string | null
          freios_ok: boolean | null
          id: string
          itens: NonNullable<Json>
          km: number | null
          observacoes: string | null
          oleo_ok: boolean | null
          pneus_ok: boolean | null
          tacografo_ok: boolean | null
          tipo: Database["public"]["Enums"]["checklist_tipo"]
          updated_at: string
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          agua_radiador_ok?: boolean | null
          combustivel_pct?: number | null
          created_at?: string
          created_by?: string | null
          foto_url?: string | null
          freios_ok?: boolean | null
          id?: string
          itens?: NonNullable<Json>
          km?: number | null
          observacoes?: string | null
          oleo_ok?: boolean | null
          pneus_ok?: boolean | null
          tacografo_ok?: boolean | null
          tipo: Database["public"]["Enums"]["checklist_tipo"]
          updated_at?: string
          viagem_id: string
        }
        Update: {
          agua_radiador_ok?: boolean | null
          combustivel_pct?: number | null
          created_at?: string
          created_by?: string | null
          foto_url?: string | null
          freios_ok?: boolean | null
          id?: string
          itens?: NonNullable<Json>
          km?: number | null
          observacoes?: string | null
          oleo_ok?: boolean | null
          pneus_ok?: boolean | null
          tacografo_ok?: boolean | null
          tipo?: Database["public"]["Enums"]["checklist_tipo"]
          updated_at?: string
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklists_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_contatos_whatsapp: {
        Row: {
          ativo: boolean
          cargo: string | null
          cliente_id: string
          created_at: string
          eventos: string[]
          id: string
          nome: string
          telefone: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cargo?: string | null
          cliente_id: string
          created_at?: string
          eventos?: string[]
          id?: string
          nome: string
          telefone: string
        }
        Update: {
          ativo?: boolean
          cargo?: string | null
          cliente_id?: string
          created_at?: string
          eventos?: string[]
          id?: string
          nome?: string
          telefone?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_contatos_whatsapp_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes: {
        Row: {
          ativo: boolean
          bairro: string | null
          cep: string | null
          cidade: string | null
          cnpj_cpf: string | null
          contato_nome: string | null
          created_at: string
          email: string | null
          endereco: string | null
          endereco_numero: string | null
          id: string
          inscricao_estadual: string | null
          nome_fantasia: string | null
          observacoes: string | null
          prazo_dias: number | null
          prazo_pagamento: Database["public"]["Enums"]["prazo_pagamento"]
          razao_social: string
          telefone: string | null
          tipo: Database["public"]["Enums"]["pessoa_tipo"]
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf?: string | null
          contato_nome?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          endereco_numero?: string | null
          id?: string
          inscricao_estadual?: string | null
          nome_fantasia?: string | null
          observacoes?: string | null
          prazo_dias?: number | null
          prazo_pagamento?: Database["public"]["Enums"]["prazo_pagamento"]
          razao_social: string
          telefone?: string | null
          tipo?: Database["public"]["Enums"]["pessoa_tipo"]
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf?: string | null
          contato_nome?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          endereco_numero?: string | null
          id?: string
          inscricao_estadual?: string | null
          nome_fantasia?: string | null
          observacoes?: string | null
          prazo_dias?: number | null
          prazo_pagamento?: Database["public"]["Enums"]["prazo_pagamento"]
          razao_social?: string
          telefone?: string | null
          tipo?: Database["public"]["Enums"]["pessoa_tipo"]
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      companies: {
        Row: {
          cidade: string | null
          created_at: string
          created_by: string | null
          emails_gerais: string[] | null
          endereco: string | null
          id: string
          latitude: number | null
          longitude: number | null
          nome: string
          place_id: string | null
          resumo: string | null
          segmento: string | null
          telefone: string | null
          telefones_gerais: string[] | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          created_at?: string
          created_by?: string | null
          emails_gerais?: string[] | null
          endereco?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          nome: string
          place_id?: string | null
          resumo?: string | null
          segmento?: string | null
          telefone?: string | null
          telefones_gerais?: string[] | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          cidade?: string | null
          created_at?: string
          created_by?: string | null
          emails_gerais?: string[] | null
          endereco?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          nome?: string
          place_id?: string | null
          resumo?: string | null
          segmento?: string | null
          telefone?: string | null
          telefones_gerais?: string[] | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      company_settings: {
        Row: {
          ativo: boolean
          bairro: string | null
          cep: string | null
          cidade: string | null
          cnpj: string | null
          contrato_modelo: Json | null
          created_at: string
          email: string | null
          emitente_fiscal: boolean
          emitente_padrao: boolean
          endereco: string | null
          endereco_numero: string | null
          id: string
          inscricao_estadual: string | null
          logo_url: string | null
          nome_fantasia: string
          razao_social: string | null
          rntrc: string | null
          telefone: string | null
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj?: string | null
          contrato_modelo?: Json | null
          created_at?: string
          email?: string | null
          emitente_fiscal?: boolean
          emitente_padrao?: boolean
          endereco?: string | null
          endereco_numero?: string | null
          id?: string
          inscricao_estadual?: string | null
          logo_url?: string | null
          nome_fantasia?: string
          razao_social?: string | null
          rntrc?: string | null
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj?: string | null
          contrato_modelo?: Json | null
          created_at?: string
          email?: string | null
          emitente_fiscal?: boolean
          emitente_padrao?: boolean
          endereco?: string | null
          endereco_numero?: string | null
          id?: string
          inscricao_estadual?: string | null
          logo_url?: string | null
          nome_fantasia?: string
          razao_social?: string | null
          rntrc?: string | null
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          apollo_id: string | null
          cargo: string | null
          company_id: string
          created_at: string
          created_by: string | null
          email: string | null
          fonte: string | null
          id: string
          lead_id: string | null
          linkedin_url: string | null
          nome: string
          observacoes: string | null
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apollo_id?: string | null
          cargo?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          fonte?: string | null
          id?: string
          lead_id?: string | null
          linkedin_url?: string | null
          nome: string
          observacoes?: string | null
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          apollo_id?: string | null
          cargo?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          fonte?: string | null
          id?: string
          lead_id?: string | null
          linkedin_url?: string | null
          nome?: string
          observacoes?: string | null
          telefone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contacts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "crm_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_atividades: {
        Row: {
          cliente_id: string | null
          created_at: string
          descricao: string | null
          id: string
          lead_id: string | null
          metadata: NonNullable<Json>
          oportunidade_id: string | null
          tipo: string
          titulo: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          lead_id?: string | null
          metadata?: NonNullable<Json>
          oportunidade_id?: string | null
          tipo: string
          titulo: string
          usuario_id?: string | null
        }
        Update: {
          cliente_id?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          lead_id?: string | null
          metadata?: NonNullable<Json>
          oportunidade_id?: string | null
          tipo?: string
          titulo?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_atividades_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_atividades_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "crm_leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_atividades_oportunidade_id_fkey"
            columns: ["oportunidade_id"]
            isOneToOne: false
            referencedRelation: "crm_oportunidades"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_emails_enviados: {
        Row: {
          assunto: string
          company_id: string | null
          contato_nome: string | null
          created_at: string
          destinatario: string
          detalhe: string | null
          empresa: string
          enviado_por: string | null
          id: string
          lead_id: string | null
          status: string
          template: string
        }
        ComputedFields: never
        Insert: {
          assunto: string
          company_id?: string | null
          contato_nome?: string | null
          created_at?: string
          destinatario: string
          detalhe?: string | null
          empresa: string
          enviado_por?: string | null
          id?: string
          lead_id?: string | null
          status?: string
          template?: string
        }
        Update: {
          assunto?: string
          company_id?: string | null
          contato_nome?: string | null
          created_at?: string
          destinatario?: string
          detalhe?: string | null
          empresa?: string
          enviado_por?: string | null
          id?: string
          lead_id?: string | null
          status?: string
          template?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_emails_enviados_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_emails_enviados_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "crm_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_etapas: {
        Row: {
          ativo: boolean
          codigo: string
          cor: string
          created_at: string
          id: string
          nome: string
          ordem: number
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo: string
          cor?: string
          created_at?: string
          id?: string
          nome: string
          ordem?: number
          tipo?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          codigo?: string
          cor?: string
          created_at?: string
          id?: string
          nome?: string
          ordem?: number
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      crm_etiquetas: {
        Row: {
          cor: string
          created_at: string
          created_by: string | null
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cor?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          cor?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      crm_leads: {
        Row: {
          cargo: string | null
          cidade: string | null
          classificacao: string | null
          cliente_id: string | null
          cnpj_cpf: string | null
          contato_nome: string | null
          created_at: string
          created_by: string | null
          email: string | null
          empresa: string
          etiquetas: string[]
          id: string
          observacoes: string | null
          origem: string | null
          potencial_faturamento: number | null
          prioridade: string
          proximo_contato: string | null
          responsavel_id: string | null
          segmento: string | null
          status: string
          telefone: string | null
          uf: string | null
          ultimo_contato: string | null
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          cidade?: string | null
          classificacao?: string | null
          cliente_id?: string | null
          cnpj_cpf?: string | null
          contato_nome?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          empresa: string
          etiquetas?: string[]
          id?: string
          observacoes?: string | null
          origem?: string | null
          potencial_faturamento?: number | null
          prioridade?: string
          proximo_contato?: string | null
          responsavel_id?: string | null
          segmento?: string | null
          status?: string
          telefone?: string | null
          uf?: string | null
          ultimo_contato?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          cargo?: string | null
          cidade?: string | null
          classificacao?: string | null
          cliente_id?: string | null
          cnpj_cpf?: string | null
          contato_nome?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          empresa?: string
          etiquetas?: string[]
          id?: string
          observacoes?: string | null
          origem?: string | null
          potencial_faturamento?: number | null
          prioridade?: string
          proximo_contato?: string | null
          responsavel_id?: string | null
          segmento?: string | null
          status?: string
          telefone?: string | null
          uf?: string | null
          ultimo_contato?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_leads_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_oportunidades: {
        Row: {
          cliente_id: string | null
          contato_email: string | null
          contato_nome: string | null
          contato_telefone: string | null
          created_at: string
          created_by: string | null
          data_prevista: string | null
          descricao: string | null
          etapa_id: string
          fechada_em: string | null
          id: string
          lead_id: string | null
          motivo_perda: string | null
          observacoes: string | null
          origem: string | null
          probabilidade: number
          responsavel_id: string | null
          servicos: string | null
          titulo: string
          updated_at: string
          valor_estimado: number
          valor_fechado: number | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          contato_email?: string | null
          contato_nome?: string | null
          contato_telefone?: string | null
          created_at?: string
          created_by?: string | null
          data_prevista?: string | null
          descricao?: string | null
          etapa_id: string
          fechada_em?: string | null
          id?: string
          lead_id?: string | null
          motivo_perda?: string | null
          observacoes?: string | null
          origem?: string | null
          probabilidade?: number
          responsavel_id?: string | null
          servicos?: string | null
          titulo: string
          updated_at?: string
          valor_estimado?: number
          valor_fechado?: number | null
        }
        Update: {
          cliente_id?: string | null
          contato_email?: string | null
          contato_nome?: string | null
          contato_telefone?: string | null
          created_at?: string
          created_by?: string | null
          data_prevista?: string | null
          descricao?: string | null
          etapa_id?: string
          fechada_em?: string | null
          id?: string
          lead_id?: string | null
          motivo_perda?: string | null
          observacoes?: string | null
          origem?: string | null
          probabilidade?: number
          responsavel_id?: string | null
          servicos?: string | null
          titulo?: string
          updated_at?: string
          valor_estimado?: number
          valor_fechado?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_oportunidades_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "crm_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "crm_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      despesas_operacionais: {
        Row: {
          categoria: string
          comprovante_path: string | null
          created_at: string
          created_by: string | null
          data: string
          descricao: string | null
          forma_pagamento_operacional: string | null
          id: string
          motorista_id: string | null
          observacoes: string | null
          updated_at: string
          valor: number
          veiculo_id: string | null
          viagem_id: string | null
        }
        ComputedFields: never
        Insert: {
          categoria: string
          comprovante_path?: string | null
          created_at?: string
          created_by?: string | null
          data?: string
          descricao?: string | null
          forma_pagamento_operacional?: string | null
          id?: string
          motorista_id?: string | null
          observacoes?: string | null
          updated_at?: string
          valor?: number
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Update: {
          categoria?: string
          comprovante_path?: string | null
          created_at?: string
          created_by?: string | null
          data?: string
          descricao?: string | null
          forma_pagamento_operacional?: string | null
          id?: string
          motorista_id?: string | null
          observacoes?: string | null
          updated_at?: string
          valor?: number
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "despesas_operacionais_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "despesas_operacionais_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "despesas_operacionais_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      faturas_fornecedor: {
        Row: {
          cancelado_em: string | null
          cancelado_por: string | null
          created_at: string
          created_by: string | null
          descricao: string
          fornecedor: string | null
          id: string
          lancamento_id: string | null
          numero: number
          periodo_fim: string
          periodo_inicio: string
          quantidade_itens: number
          status: string
          tipo: string
          valor: number
          vencimento: string | null
        }
        ComputedFields: never
        Insert: {
          cancelado_em?: string | null
          cancelado_por?: string | null
          created_at?: string
          created_by?: string | null
          descricao: string
          fornecedor?: string | null
          id?: string
          lancamento_id?: string | null
          numero?: number
          periodo_fim: string
          periodo_inicio: string
          quantidade_itens?: number
          status?: string
          tipo: string
          valor?: number
          vencimento?: string | null
        }
        Update: {
          cancelado_em?: string | null
          cancelado_por?: string | null
          created_at?: string
          created_by?: string | null
          descricao?: string
          fornecedor?: string | null
          id?: string
          lancamento_id?: string | null
          numero?: number
          periodo_fim?: string
          periodo_inicio?: string
          quantidade_itens?: number
          status?: string
          tipo?: string
          valor?: number
          vencimento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "faturas_fornecedor_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      fechamento_descontos: {
        Row: {
          created_at: string
          created_by: string | null
          data: string | null
          descricao: string
          fechamento_id: string
          id: string
          origem: string | null
          origem_id: string | null
          valor: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          data?: string | null
          descricao: string
          fechamento_id: string
          id?: string
          origem?: string | null
          origem_id?: string | null
          valor?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data?: string | null
          descricao?: string
          fechamento_id?: string
          id?: string
          origem?: string | null
          origem_id?: string | null
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fechamento_descontos_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      fechamento_viagens: {
        Row: {
          adicionais: number
          ativo: boolean
          created_at: string
          descontos: number
          fechamento_id: string
          frete: number
          id: string
          pedagio: number
          tipo: string
          total: number
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          adicionais?: number
          ativo?: boolean
          created_at?: string
          descontos?: number
          fechamento_id: string
          frete?: number
          id?: string
          pedagio?: number
          tipo: string
          total?: number
          viagem_id: string
        }
        Update: {
          adicionais?: number
          ativo?: boolean
          created_at?: string
          descontos?: number
          fechamento_id?: string
          frete?: number
          id?: string
          pedagio?: number
          tipo?: string
          total?: number
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fechamento_viagens_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fechamento_viagens_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      fechamentos: {
        Row: {
          cancelado_em: string | null
          cancelado_por: string | null
          cliente_id: string | null
          created_at: string
          created_by: string | null
          descricao: string
          id: string
          lancamento_id: string | null
          motorista_id: string | null
          numero: number
          observacoes: string | null
          periodo_fim: string
          periodo_inicio: string
          status: string
          tipo: string
          updated_at: string
          valor: number
          valor_descontos_extras: number
          valor_viagens: number
          veiculo_id: string | null
          vencimento: string | null
        }
        ComputedFields: never
        Insert: {
          cancelado_em?: string | null
          cancelado_por?: string | null
          cliente_id?: string | null
          created_at?: string
          created_by?: string | null
          descricao: string
          id?: string
          lancamento_id?: string | null
          motorista_id?: string | null
          numero?: number
          observacoes?: string | null
          periodo_fim: string
          periodo_inicio: string
          status?: string
          tipo: string
          updated_at?: string
          valor?: number
          valor_descontos_extras?: number
          valor_viagens?: number
          veiculo_id?: string | null
          vencimento?: string | null
        }
        Update: {
          cancelado_em?: string | null
          cancelado_por?: string | null
          cliente_id?: string | null
          created_at?: string
          created_by?: string | null
          descricao?: string
          id?: string
          lancamento_id?: string | null
          motorista_id?: string | null
          numero?: number
          observacoes?: string | null
          periodo_fim?: string
          periodo_inicio?: string
          status?: string
          tipo?: string
          updated_at?: string
          valor?: number
          valor_descontos_extras?: number
          valor_viagens?: number
          veiculo_id?: string | null
          vencimento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fechamentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fechamentos_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fechamentos_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fechamentos_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_lancamentos: {
        Row: {
          categoria: string | null
          centro_custo: string | null
          cliente_id: string | null
          created_at: string
          created_by: string | null
          data_competencia: string | null
          data_emissao: string
          data_pagamento: string | null
          data_vencimento: string | null
          descricao: string
          fechamento_id: string | null
          forma_pagamento: Database["public"]["Enums"]["forma_pagamento"] | null
          fornecedor_id: string | null
          id: string
          motorista_id: string | null
          numero_documento: string | null
          observacoes: string | null
          origem: string | null
          origem_id: string | null
          plano_conta_id: string | null
          status: Database["public"]["Enums"]["financeiro_status"]
          tipo: Database["public"]["Enums"]["financeiro_tipo"]
          updated_at: string
          valor: number
          veiculo_id: string | null
          viagem_id: string | null
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          centro_custo?: string | null
          cliente_id?: string | null
          created_at?: string
          created_by?: string | null
          data_competencia?: string | null
          data_emissao?: string
          data_pagamento?: string | null
          data_vencimento?: string | null
          descricao: string
          fechamento_id?: string | null
          forma_pagamento?:
            | Database["public"]["Enums"]["forma_pagamento"]
            | null
          fornecedor_id?: string | null
          id?: string
          motorista_id?: string | null
          numero_documento?: string | null
          observacoes?: string | null
          origem?: string | null
          origem_id?: string | null
          plano_conta_id?: string | null
          status?: Database["public"]["Enums"]["financeiro_status"]
          tipo: Database["public"]["Enums"]["financeiro_tipo"]
          updated_at?: string
          valor: number
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Update: {
          categoria?: string | null
          centro_custo?: string | null
          cliente_id?: string | null
          created_at?: string
          created_by?: string | null
          data_competencia?: string | null
          data_emissao?: string
          data_pagamento?: string | null
          data_vencimento?: string | null
          descricao?: string
          fechamento_id?: string | null
          forma_pagamento?:
            | Database["public"]["Enums"]["forma_pagamento"]
            | null
          fornecedor_id?: string | null
          id?: string
          motorista_id?: string | null
          numero_documento?: string | null
          observacoes?: string | null
          origem?: string | null
          origem_id?: string | null
          plano_conta_id?: string | null
          status?: Database["public"]["Enums"]["financeiro_status"]
          tipo?: Database["public"]["Enums"]["financeiro_tipo"]
          updated_at?: string
          valor?: number
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_lancamentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_plano_conta_id_fkey"
            columns: ["plano_conta_id"]
            isOneToOne: false
            referencedRelation: "plano_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      fiscal_ciots: {
        Row: {
          cliente_id: string | null
          contratado_documento: string
          contratado_nome: string
          contratado_rntrc: string | null
          created_at: string
          created_by: string | null
          data_emissao: string
          distancia_km: number | null
          empresa_id: string | null
          id: string
          mdfe_id: string | null
          motivo: string | null
          motorista_id: string | null
          numero_ciot: string | null
          observacoes: string | null
          payload: NonNullable<Json>
          protocolo: string | null
          provedor: string
          resultado: Json | null
          status: string
          tipo_contratado: string
          updated_at: string
          valor_adiantamento: number
          valor_frete: number
          valor_quitacao: number
          veiculo_id: string | null
          viagem_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          contratado_documento: string
          contratado_nome: string
          contratado_rntrc?: string | null
          created_at?: string
          created_by?: string | null
          data_emissao?: string
          distancia_km?: number | null
          empresa_id?: string | null
          id?: string
          mdfe_id?: string | null
          motivo?: string | null
          motorista_id?: string | null
          numero_ciot?: string | null
          observacoes?: string | null
          payload?: NonNullable<Json>
          protocolo?: string | null
          provedor?: string
          resultado?: Json | null
          status?: string
          tipo_contratado?: string
          updated_at?: string
          valor_adiantamento?: number
          valor_frete?: number
          valor_quitacao?: number
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Update: {
          cliente_id?: string | null
          contratado_documento?: string
          contratado_nome?: string
          contratado_rntrc?: string | null
          created_at?: string
          created_by?: string | null
          data_emissao?: string
          distancia_km?: number | null
          empresa_id?: string | null
          id?: string
          mdfe_id?: string | null
          motivo?: string | null
          motorista_id?: string | null
          numero_ciot?: string | null
          observacoes?: string | null
          payload?: NonNullable<Json>
          protocolo?: string | null
          provedor?: string
          resultado?: Json | null
          status?: string
          tipo_contratado?: string
          updated_at?: string
          valor_adiantamento?: number
          valor_frete?: number
          valor_quitacao?: number
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fiscal_ciots_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_ciots_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "company_settings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_ciots_mdfe_id_fkey"
            columns: ["mdfe_id"]
            isOneToOne: false
            referencedRelation: "fiscal_documentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_ciots_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_ciots_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_ciots_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      fiscal_documentos: {
        Row: {
          ambiente: string
          bsoft_id: string | null
          chave_acesso: string | null
          ciot: string | null
          cliente_id: string | null
          created_at: string
          created_by: string | null
          empresa_id: string | null
          fechamento_id: string | null
          id: string
          id_integracao: string
          motivo: string | null
          motorista_id: string | null
          numero: string | null
          observacoes: string | null
          payload: NonNullable<Json>
          peso_kg: number | null
          produto_predominante: string | null
          resultado: Json | null
          serie: string | null
          status: string
          tipo: string
          transacao_id: string | null
          updated_at: string
          valor: number
          veiculo_id: string | null
          viagem_id: string | null
        }
        ComputedFields: never
        Insert: {
          ambiente?: string
          bsoft_id?: string | null
          chave_acesso?: string | null
          ciot?: string | null
          cliente_id?: string | null
          created_at?: string
          created_by?: string | null
          empresa_id?: string | null
          fechamento_id?: string | null
          id?: string
          id_integracao?: string
          motivo?: string | null
          motorista_id?: string | null
          numero?: string | null
          observacoes?: string | null
          payload?: NonNullable<Json>
          peso_kg?: number | null
          produto_predominante?: string | null
          resultado?: Json | null
          serie?: string | null
          status?: string
          tipo: string
          transacao_id?: string | null
          updated_at?: string
          valor?: number
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Update: {
          ambiente?: string
          bsoft_id?: string | null
          chave_acesso?: string | null
          ciot?: string | null
          cliente_id?: string | null
          created_at?: string
          created_by?: string | null
          empresa_id?: string | null
          fechamento_id?: string | null
          id?: string
          id_integracao?: string
          motivo?: string | null
          motorista_id?: string | null
          numero?: string | null
          observacoes?: string | null
          payload?: NonNullable<Json>
          peso_kg?: number | null
          produto_predominante?: string | null
          resultado?: Json | null
          serie?: string | null
          status?: string
          tipo?: string
          transacao_id?: string | null
          updated_at?: string
          valor?: number
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fiscal_documentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_documentos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "company_settings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_documentos_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_documentos_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_documentos_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_documentos_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      fiscal_integracao_config: {
        Row: {
          bsoft_api_token: string | null
          bsoft_api_token_homologacao: string | null
          bsoft_api_token_mdfe: string | null
          bsoft_api_token_mdfe_homologacao: string | null
          bsoft_tenant_id: string | null
          bsoft_tenant_id_homologacao: string | null
          bsoft_tenant_id_mdfe: string | null
          bsoft_tenant_id_mdfe_homologacao: string | null
          bsoft_usuario_api: string | null
          id: string
          singleton: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          bsoft_api_token?: string | null
          bsoft_api_token_homologacao?: string | null
          bsoft_api_token_mdfe?: string | null
          bsoft_api_token_mdfe_homologacao?: string | null
          bsoft_tenant_id?: string | null
          bsoft_tenant_id_homologacao?: string | null
          bsoft_tenant_id_mdfe?: string | null
          bsoft_tenant_id_mdfe_homologacao?: string | null
          bsoft_usuario_api?: string | null
          id?: string
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          bsoft_api_token?: string | null
          bsoft_api_token_homologacao?: string | null
          bsoft_api_token_mdfe?: string | null
          bsoft_api_token_mdfe_homologacao?: string | null
          bsoft_tenant_id?: string | null
          bsoft_tenant_id_homologacao?: string | null
          bsoft_tenant_id_mdfe?: string | null
          bsoft_tenant_id_mdfe_homologacao?: string | null
          bsoft_usuario_api?: string | null
          id?: string
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      fiscal_mdfe_ctes: {
        Row: {
          created_at: string
          cte_id: string
          id: string
          mdfe_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cte_id: string
          id?: string
          mdfe_id: string
        }
        Update: {
          created_at?: string
          cte_id?: string
          id?: string
          mdfe_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fiscal_mdfe_ctes_cte_id_fkey"
            columns: ["cte_id"]
            isOneToOne: false
            referencedRelation: "fiscal_documentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fiscal_mdfe_ctes_mdfe_id_fkey"
            columns: ["mdfe_id"]
            isOneToOne: false
            referencedRelation: "fiscal_documentos"
            referencedColumns: ["id"]
          },
        ]
      }
      fornecedores: {
        Row: {
          ativo: boolean
          categoria: Database["public"]["Enums"]["fornecedor_categoria"]
          cidade: string | null
          cnpj_cpf: string | null
          contato_nome: string | null
          created_at: string
          email: string | null
          endereco: string | null
          id: string
          nome_fantasia: string | null
          observacoes: string | null
          razao_social: string
          telefone: string | null
          tipo: Database["public"]["Enums"]["pessoa_tipo"]
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria?: Database["public"]["Enums"]["fornecedor_categoria"]
          cidade?: string | null
          cnpj_cpf?: string | null
          contato_nome?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          id?: string
          nome_fantasia?: string | null
          observacoes?: string | null
          razao_social: string
          telefone?: string | null
          tipo?: Database["public"]["Enums"]["pessoa_tipo"]
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          categoria?: Database["public"]["Enums"]["fornecedor_categoria"]
          cidade?: string | null
          cnpj_cpf?: string | null
          contato_nome?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          id?: string
          nome_fantasia?: string | null
          observacoes?: string | null
          razao_social?: string
          telefone?: string | null
          tipo?: Database["public"]["Enums"]["pessoa_tipo"]
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      frete_faixas: {
        Row: {
          created_at: string
          descricao: string | null
          id: string
          km_max: number
          km_min: number
          ordem: number
          tabela_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao?: string | null
          id?: string
          km_max: number
          km_min?: number
          ordem?: number
          tabela_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          id?: string
          km_max?: number
          km_min?: number
          ordem?: number
          tabela_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "frete_faixas_tabela_id_fkey"
            columns: ["tabela_id"]
            isOneToOne: false
            referencedRelation: "frete_tabelas"
            referencedColumns: ["id"]
          },
        ]
      }
      frete_precos: {
        Row: {
          created_at: string
          faixa_id: string
          id: string
          tipologia_id: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          faixa_id: string
          id?: string
          tipologia_id: string
          updated_at?: string
          valor?: number
        }
        Update: {
          created_at?: string
          faixa_id?: string
          id?: string
          tipologia_id?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "frete_precos_faixa_id_fkey"
            columns: ["faixa_id"]
            isOneToOne: false
            referencedRelation: "frete_faixas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "frete_precos_tipologia_id_fkey"
            columns: ["tipologia_id"]
            isOneToOne: false
            referencedRelation: "tipologias_veiculo"
            referencedColumns: ["id"]
          },
        ]
      }
      frete_tabelas: {
        Row: {
          ativo: boolean
          cliente_id: string
          created_at: string
          created_by: string | null
          destino: string
          id: string
          nome: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cliente_id: string
          created_at?: string
          created_by?: string | null
          destino: string
          id?: string
          nome?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          ativo?: boolean
          cliente_id?: string
          created_at?: string
          created_by?: string | null
          destino?: string
          id?: string
          nome?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "frete_tabelas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      hunter_abordagens: {
        Row: {
          canal_envio: string | null
          cargo: string | null
          cliente_id: string | null
          company_id: string | null
          contato: string | null
          created_at: string
          email: string | null
          empresa: string
          enviado_em: string | null
          id: string
          mensagens: NonNullable<Json>
          observacao: string | null
          respondido_em: string | null
          resposta_cliente: string | null
          segmento: string | null
          status: string
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          canal_envio?: string | null
          cargo?: string | null
          cliente_id?: string | null
          company_id?: string | null
          contato?: string | null
          created_at?: string
          email?: string | null
          empresa: string
          enviado_em?: string | null
          id?: string
          mensagens?: NonNullable<Json>
          observacao?: string | null
          respondido_em?: string | null
          resposta_cliente?: string | null
          segmento?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Update: {
          canal_envio?: string | null
          cargo?: string | null
          cliente_id?: string | null
          company_id?: string | null
          contato?: string | null
          created_at?: string
          email?: string | null
          empresa?: string
          enviado_em?: string | null
          id?: string
          mensagens?: NonNullable<Json>
          observacao?: string | null
          respondido_em?: string | null
          resposta_cliente?: string | null
          segmento?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      hunter_clientes: {
        Row: {
          cargo: string | null
          cidade: string | null
          contato: string | null
          created_at: string
          email: string | null
          empresa: string
          id: string
          observacao: string | null
          segmento: string | null
          telefone: string | null
          tipo_frete: string | null
          ultima_abordagem_em: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          cidade?: string | null
          contato?: string | null
          created_at?: string
          email?: string | null
          empresa: string
          id?: string
          observacao?: string | null
          segmento?: string | null
          telefone?: string | null
          tipo_frete?: string | null
          ultima_abordagem_em?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          cargo?: string | null
          cidade?: string | null
          contato?: string | null
          created_at?: string
          email?: string | null
          empresa?: string
          id?: string
          observacao?: string | null
          segmento?: string | null
          telefone?: string | null
          tipo_frete?: string | null
          ultima_abordagem_em?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      manutencoes: {
        Row: {
          created_at: string
          created_by: string | null
          data: string
          descricao: string | null
          fornecedor_id: string | null
          id: string
          km_atual: number | null
          motorista_id: string | null
          nota_path: string | null
          observacoes: string | null
          oficina: string | null
          proxima_revisao_data: string | null
          proxima_revisao_km: number | null
          tipo: string
          updated_at: string
          valor: number
          veiculo_id: string
          viagem_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          data: string
          descricao?: string | null
          fornecedor_id?: string | null
          id?: string
          km_atual?: number | null
          motorista_id?: string | null
          nota_path?: string | null
          observacoes?: string | null
          oficina?: string | null
          proxima_revisao_data?: string | null
          proxima_revisao_km?: number | null
          tipo: string
          updated_at?: string
          valor?: number
          veiculo_id: string
          viagem_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data?: string
          descricao?: string | null
          fornecedor_id?: string | null
          id?: string
          km_atual?: number | null
          motorista_id?: string | null
          nota_path?: string | null
          observacoes?: string | null
          oficina?: string | null
          proxima_revisao_data?: string | null
          proxima_revisao_km?: number | null
          tipo?: string
          updated_at?: string
          valor?: number
          veiculo_id?: string
          viagem_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "manutencoes_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "manutencoes_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "manutencoes_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "manutencoes_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      monitor_clientes: {
        Row: {
          cliente_id: string
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "monitor_clientes_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      motorista_antecipacoes: {
        Row: {
          created_at: string
          created_by: string | null
          data: string
          descricao: string
          fechamento_id: string | null
          id: string
          motorista_id: string
          observacoes: string | null
          updated_at: string
          valor: number
          veiculo_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          data?: string
          descricao: string
          fechamento_id?: string | null
          id?: string
          motorista_id: string
          observacoes?: string | null
          updated_at?: string
          valor: number
          veiculo_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data?: string
          descricao?: string
          fechamento_id?: string | null
          id?: string
          motorista_id?: string
          observacoes?: string | null
          updated_at?: string
          valor?: number
          veiculo_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "motorista_antecipacoes_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "motorista_antecipacoes_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "motorista_antecipacoes_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
        ]
      }
      motorista_chat_mensagens: {
        Row: {
          autor: string
          autor_user_id: string | null
          contato_id: string | null
          contato_nome: string | null
          created_at: string
          destino: string
          envio_erro: string | null
          id: string
          motorista_id: string
          telefone: string | null
          texto: string
          viagem_id: string | null
          wamid: string | null
        }
        ComputedFields: never
        Insert: {
          autor: string
          autor_user_id?: string | null
          contato_id?: string | null
          contato_nome?: string | null
          created_at?: string
          destino?: string
          envio_erro?: string | null
          id?: string
          motorista_id: string
          telefone?: string | null
          texto: string
          viagem_id?: string | null
          wamid?: string | null
        }
        Update: {
          autor?: string
          autor_user_id?: string | null
          contato_id?: string | null
          contato_nome?: string | null
          created_at?: string
          destino?: string
          envio_erro?: string | null
          id?: string
          motorista_id?: string
          telefone?: string | null
          texto?: string
          viagem_id?: string | null
          wamid?: string | null
        }
        Relationships: []
      }
      motorista_contratos: {
        Row: {
          assinado_em: string
          assinatura_path: string
          cnpj: string
          created_at: string
          dados_snapshot: NonNullable<Json>
          id: string
          motorista_id: string
          pdf_path: string
          razao_social: string
          rntrc: string
          status: string
          user_agent: string | null
          user_id: string
          versao: string
        }
        ComputedFields: never
        Insert: {
          assinado_em?: string
          assinatura_path: string
          cnpj: string
          created_at?: string
          dados_snapshot?: NonNullable<Json>
          id?: string
          motorista_id: string
          pdf_path: string
          razao_social: string
          rntrc: string
          status?: string
          user_agent?: string | null
          user_id: string
          versao?: string
        }
        Update: {
          assinado_em?: string
          assinatura_path?: string
          cnpj?: string
          created_at?: string
          dados_snapshot?: NonNullable<Json>
          id?: string
          motorista_id?: string
          pdf_path?: string
          razao_social?: string
          rntrc?: string
          status?: string
          user_agent?: string | null
          user_id?: string
          versao?: string
        }
        Relationships: [
          {
            foreignKeyName: "motorista_contratos_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
        ]
      }
      motorista_veiculo_historico: {
        Row: {
          created_at: string
          data_fim: string | null
          data_inicio: string
          id: string
          motorista_id: string
          status: string
          updated_at: string
          veiculo_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          id?: string
          motorista_id: string
          status?: string
          updated_at?: string
          veiculo_id: string
        }
        Update: {
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          id?: string
          motorista_id?: string
          status?: string
          updated_at?: string
          veiculo_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "motorista_veiculo_historico_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "motorista_veiculo_historico_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
        ]
      }
      motoristas: {
        Row: {
          ativo: boolean
          cidade: string | null
          cnh: string | null
          cnh_categoria: string | null
          cnh_validade: string | null
          cnpj_empresa: string | null
          cpf: string | null
          created_at: string
          email: string | null
          endereco: string | null
          id: string
          nome: string
          observacoes: string | null
          prazo_dias: number | null
          prazo_pagamento: Database["public"]["Enums"]["prazo_pagamento"]
          razao_social: string | null
          rntrc: string | null
          telefone: string | null
          uf: string | null
          updated_at: string
          user_id: string | null
          veiculo_id: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cidade?: string | null
          cnh?: string | null
          cnh_categoria?: string | null
          cnh_validade?: string | null
          cnpj_empresa?: string | null
          cpf?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          id?: string
          nome: string
          observacoes?: string | null
          prazo_dias?: number | null
          prazo_pagamento?: Database["public"]["Enums"]["prazo_pagamento"]
          razao_social?: string | null
          rntrc?: string | null
          telefone?: string | null
          uf?: string | null
          updated_at?: string
          user_id?: string | null
          veiculo_id?: string | null
        }
        Update: {
          ativo?: boolean
          cidade?: string | null
          cnh?: string | null
          cnh_categoria?: string | null
          cnh_validade?: string | null
          cnpj_empresa?: string | null
          cpf?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          id?: string
          nome?: string
          observacoes?: string | null
          prazo_dias?: number | null
          prazo_pagamento?: Database["public"]["Enums"]["prazo_pagamento"]
          razao_social?: string | null
          rntrc?: string | null
          telefone?: string | null
          uf?: string | null
          updated_at?: string
          user_id?: string | null
          veiculo_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "motoristas_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
        ]
      }
      notificacoes: {
        Row: {
          categoria: string
          cliente_id: string | null
          created_at: string
          id: string
          lida_em: string | null
          link: string | null
          mensagem: string | null
          origem: string | null
          origem_id: string | null
          prioridade: string
          tipo: string
          titulo: string
          user_id: string
          viagem_id: string | null
        }
        ComputedFields: never
        Insert: {
          categoria?: string
          cliente_id?: string | null
          created_at?: string
          id?: string
          lida_em?: string | null
          link?: string | null
          mensagem?: string | null
          origem?: string | null
          origem_id?: string | null
          prioridade?: string
          tipo?: string
          titulo: string
          user_id: string
          viagem_id?: string | null
        }
        Update: {
          categoria?: string
          cliente_id?: string | null
          created_at?: string
          id?: string
          lida_em?: string | null
          link?: string | null
          mensagem?: string | null
          origem?: string | null
          origem_id?: string | null
          prioridade?: string
          tipo?: string
          titulo?: string
          user_id?: string
          viagem_id?: string | null
        }
        Relationships: []
      }
      paginas_monitoradas: {
        Row: {
          alterado_em: string | null
          ativo: boolean
          categoria: string
          created_at: string
          id: string
          nome: string
          teve_alteracao: boolean
          ultima_verificacao_em: string | null
          ultimo_conteudo: string | null
          ultimo_diff: string | null
          ultimo_erro: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          alterado_em?: string | null
          ativo?: boolean
          categoria?: string
          created_at?: string
          id?: string
          nome: string
          teve_alteracao?: boolean
          ultima_verificacao_em?: string | null
          ultimo_conteudo?: string | null
          ultimo_diff?: string | null
          ultimo_erro?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          alterado_em?: string | null
          ativo?: boolean
          categoria?: string
          created_at?: string
          id?: string
          nome?: string
          teve_alteracao?: boolean
          ultima_verificacao_em?: string | null
          ultimo_conteudo?: string | null
          ultimo_diff?: string | null
          ultimo_erro?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      parceiros_candidaturas: {
        Row: {
          ano: number | null
          aprovado_em: string | null
          aprovado_por: string | null
          capacidade_kg: number | null
          carroceria: string | null
          cidade: string | null
          created_at: string
          documento: string | null
          email: string | null
          experiencia: string | null
          id: string
          marca_modelo: string | null
          motivo_rejeicao: string | null
          motorista_id: string | null
          nome: string
          numero_antt: string | null
          origem: string
          payload: NonNullable<Json>
          placa: string | null
          regioes: string | null
          sobre: string | null
          status: string
          telefone: string | null
          tem_antt: boolean | null
          tipo_veiculo: string | null
          tipos_carga: string | null
          uf: string | null
          updated_at: string
          veiculo_id: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          ano?: number | null
          aprovado_em?: string | null
          aprovado_por?: string | null
          capacidade_kg?: number | null
          carroceria?: string | null
          cidade?: string | null
          created_at?: string
          documento?: string | null
          email?: string | null
          experiencia?: string | null
          id?: string
          marca_modelo?: string | null
          motivo_rejeicao?: string | null
          motorista_id?: string | null
          nome: string
          numero_antt?: string | null
          origem?: string
          payload?: NonNullable<Json>
          placa?: string | null
          regioes?: string | null
          sobre?: string | null
          status?: string
          telefone?: string | null
          tem_antt?: boolean | null
          tipo_veiculo?: string | null
          tipos_carga?: string | null
          uf?: string | null
          updated_at?: string
          veiculo_id?: string | null
          whatsapp?: string | null
        }
        Update: {
          ano?: number | null
          aprovado_em?: string | null
          aprovado_por?: string | null
          capacidade_kg?: number | null
          carroceria?: string | null
          cidade?: string | null
          created_at?: string
          documento?: string | null
          email?: string | null
          experiencia?: string | null
          id?: string
          marca_modelo?: string | null
          motivo_rejeicao?: string | null
          motorista_id?: string | null
          nome?: string
          numero_antt?: string | null
          origem?: string
          payload?: NonNullable<Json>
          placa?: string | null
          regioes?: string | null
          sobre?: string | null
          status?: string
          telefone?: string | null
          tem_antt?: boolean | null
          tipo_veiculo?: string | null
          tipos_carga?: string | null
          uf?: string | null
          updated_at?: string
          veiculo_id?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parceiros_candidaturas_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parceiros_candidaturas_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
        ]
      }
      pecas: {
        Row: {
          created_at: string
          created_by: string | null
          data: string
          descricao: string
          fatura_id: string | null
          fechamento_id: string | null
          fornecedor: string | null
          id: string
          motorista_id: string | null
          nota_fiscal: string | null
          observacoes: string | null
          quantidade: number
          updated_at: string
          valor_total: number
          veiculo_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          data?: string
          descricao: string
          fatura_id?: string | null
          fechamento_id?: string | null
          fornecedor?: string | null
          id?: string
          motorista_id?: string | null
          nota_fiscal?: string | null
          observacoes?: string | null
          quantidade?: number
          updated_at?: string
          valor_total?: number
          veiculo_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data?: string
          descricao?: string
          fatura_id?: string | null
          fechamento_id?: string | null
          fornecedor?: string | null
          id?: string
          motorista_id?: string | null
          nota_fiscal?: string | null
          observacoes?: string | null
          quantidade?: number
          updated_at?: string
          valor_total?: number
          veiculo_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pecas_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "faturas_fornecedor"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pecas_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pecas_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pecas_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
        ]
      }
      plano_auditoria: {
        Row: {
          acao: string
          created_at: string
          dados_antes: Json | null
          dados_depois: Json | null
          descricao: string | null
          entidade: string
          entidade_id: string
          id: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          created_at?: string
          dados_antes?: Json | null
          dados_depois?: Json | null
          descricao?: string | null
          entidade: string
          entidade_id: string
          id?: string
          usuario_id?: string | null
        }
        Update: {
          acao?: string
          created_at?: string
          dados_antes?: Json | null
          dados_depois?: Json | null
          descricao?: string | null
          entidade?: string
          entidade_id?: string
          id?: string
          usuario_id?: string | null
        }
        Relationships: []
      }
      plano_contas: {
        Row: {
          ativo: boolean
          centro_custo: string | null
          codigo: string
          created_at: string
          created_by: string | null
          descricao: string | null
          id: string
          nome: string
          subgrupo_id: string
          tipo: Database["public"]["Enums"]["plano_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          centro_custo?: string | null
          codigo: string
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          nome: string
          subgrupo_id: string
          tipo: Database["public"]["Enums"]["plano_tipo"]
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          centro_custo?: string | null
          codigo?: string
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          nome?: string
          subgrupo_id?: string
          tipo?: Database["public"]["Enums"]["plano_tipo"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plano_contas_subgrupo_id_fkey"
            columns: ["subgrupo_id"]
            isOneToOne: false
            referencedRelation: "plano_subgrupos"
            referencedColumns: ["id"]
          },
        ]
      }
      plano_grupos: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          created_by: string | null
          id: string
          nome: string
          ordem: number
          tipo: Database["public"]["Enums"]["plano_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome: string
          ordem?: number
          tipo: Database["public"]["Enums"]["plano_tipo"]
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome?: string
          ordem?: number
          tipo?: Database["public"]["Enums"]["plano_tipo"]
          updated_at?: string
        }
        Relationships: []
      }
      plano_subgrupos: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          created_by: string | null
          grupo_id: string
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo: string
          created_at?: string
          created_by?: string | null
          grupo_id: string
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          created_by?: string | null
          grupo_id?: string
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plano_subgrupos_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "plano_grupos"
            referencedColumns: ["id"]
          },
        ]
      }
      pracas_pedagio: {
        Row: {
          acesso: boolean
          ativo: boolean
          chave: string
          concessionaria: string
          created_at: string
          direcao: number | null
          fonte: string
          fonte_url: string | null
          grupo: string | null
          id: string
          km: number | null
          latitude: number
          longitude: number
          municipio: string
          nome: string
          raio_m: number
          regulador: string | null
          rodovia: string
          tarifa_comercial_fixa: number | null
          tarifa_comercial_fixa_fds: number | null
          tarifa_data: string | null
          tarifa_eixo: number | null
          tarifa_eixo_fds: number | null
          tarifa_moto: number | null
          tarifa_moto_fds: number | null
          tarifa_passeio: number
          tarifa_passeio_fds: number | null
          tipo: string
          uf: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acesso?: boolean
          ativo?: boolean
          chave: string
          concessionaria?: string
          created_at?: string
          direcao?: number | null
          fonte?: string
          fonte_url?: string | null
          grupo?: string | null
          id?: string
          km?: number | null
          latitude: number
          longitude: number
          municipio?: string
          nome: string
          raio_m?: number
          regulador?: string | null
          rodovia?: string
          tarifa_comercial_fixa?: number | null
          tarifa_comercial_fixa_fds?: number | null
          tarifa_data?: string | null
          tarifa_eixo?: number | null
          tarifa_eixo_fds?: number | null
          tarifa_moto?: number | null
          tarifa_moto_fds?: number | null
          tarifa_passeio: number
          tarifa_passeio_fds?: number | null
          tipo?: string
          uf?: string
          updated_at?: string
        }
        Update: {
          acesso?: boolean
          ativo?: boolean
          chave?: string
          concessionaria?: string
          created_at?: string
          direcao?: number | null
          fonte?: string
          fonte_url?: string | null
          grupo?: string | null
          id?: string
          km?: number | null
          latitude?: number
          longitude?: number
          municipio?: string
          nome?: string
          raio_m?: number
          regulador?: string | null
          rodovia?: string
          tarifa_comercial_fixa?: number | null
          tarifa_comercial_fixa_fds?: number | null
          tarifa_data?: string | null
          tarifa_eixo?: number | null
          tarifa_eixo_fds?: number | null
          tarifa_moto?: number | null
          tarifa_moto_fds?: number | null
          tarifa_passeio?: number
          tarifa_passeio_fds?: number | null
          tipo?: string
          uf?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          ativo: boolean
          avatar_url: string | null
          created_at: string
          email: string
          id: string
          nome: string
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          avatar_url?: string | null
          created_at?: string
          email: string
          id: string
          nome?: string
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          avatar_url?: string | null
          created_at?: string
          email?: string
          id?: string
          nome?: string
          telefone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      push_tokens: {
        Row: {
          atualizado_em: string
          criado_em: string
          id: string
          plataforma: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          criado_em?: string
          id?: string
          plataforma?: string
          token: string
          user_id: string
        }
        Update: {
          atualizado_em?: string
          criado_em?: string
          id?: string
          plataforma?: string
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      roteirizacao_projetos: {
        Row: {
          created_at: string
          created_by: string | null
          criado_por_cliente: string | null
          criado_por_nome: string | null
          dados: NonNullable<Json>
          data_operacao: string | null
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          criado_por_cliente?: string | null
          criado_por_nome?: string | null
          dados?: NonNullable<Json>
          data_operacao?: string | null
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          criado_por_cliente?: string | null
          criado_por_nome?: string | null
          dados?: NonNullable<Json>
          data_operacao?: string | null
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      simulacoes_viagem: {
        Row: {
          cliente_id: string | null
          comissao_percentual: number | null
          comissao_valor: number | null
          consumo_km_l: number | null
          created_at: string
          created_by: string | null
          custo_combustivel: number | null
          custo_pedagios: number | null
          custo_total: number | null
          destino: string
          distancia_km: number | null
          duracao_min: number | null
          eixos: number
          id: string
          litros: number | null
          lucro: number | null
          margem: number | null
          motorista_id: string | null
          nome: string | null
          origem: string
          paradas: NonNullable<Json>
          polyline: string | null
          preco_combustivel: number | null
          provisao_manutencao_km: number | null
          provisao_pneus_km: number | null
          reboque_id: string | null
          tipo_rota: string
          tipo_veiculo: string
          updated_at: string
          valor_frete: number | null
          veiculo_id: string | null
          viagem_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          comissao_percentual?: number | null
          comissao_valor?: number | null
          consumo_km_l?: number | null
          created_at?: string
          created_by?: string | null
          custo_combustivel?: number | null
          custo_pedagios?: number | null
          custo_total?: number | null
          destino: string
          distancia_km?: number | null
          duracao_min?: number | null
          eixos?: number
          id?: string
          litros?: number | null
          lucro?: number | null
          margem?: number | null
          motorista_id?: string | null
          nome?: string | null
          origem: string
          paradas?: NonNullable<Json>
          polyline?: string | null
          preco_combustivel?: number | null
          provisao_manutencao_km?: number | null
          provisao_pneus_km?: number | null
          reboque_id?: string | null
          tipo_rota?: string
          tipo_veiculo?: string
          updated_at?: string
          valor_frete?: number | null
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Update: {
          cliente_id?: string | null
          comissao_percentual?: number | null
          comissao_valor?: number | null
          consumo_km_l?: number | null
          created_at?: string
          created_by?: string | null
          custo_combustivel?: number | null
          custo_pedagios?: number | null
          custo_total?: number | null
          destino?: string
          distancia_km?: number | null
          duracao_min?: number | null
          eixos?: number
          id?: string
          litros?: number | null
          lucro?: number | null
          margem?: number | null
          motorista_id?: string | null
          nome?: string | null
          origem?: string
          paradas?: NonNullable<Json>
          polyline?: string | null
          preco_combustivel?: number | null
          provisao_manutencao_km?: number | null
          provisao_pneus_km?: number | null
          reboque_id?: string | null
          tipo_rota?: string
          tipo_veiculo?: string
          updated_at?: string
          valor_frete?: number | null
          veiculo_id?: string | null
          viagem_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "simulacoes_viagem_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulacoes_viagem_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulacoes_viagem_reboque_id_fkey"
            columns: ["reboque_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulacoes_viagem_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulacoes_viagem_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      system_settings: {
        Row: {
          casas_decimais: number
          default_theme: string
          dias_alerta_atraso: number
          dias_alerta_vencer: number
          id: string
          moeda: string
          notif_config: NonNullable<Json>
          prazo_padrao_vencimento: number
          singleton: boolean
          timezone: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          casas_decimais?: number
          default_theme?: string
          dias_alerta_atraso?: number
          dias_alerta_vencer?: number
          id?: string
          moeda?: string
          notif_config?: NonNullable<Json>
          prazo_padrao_vencimento?: number
          singleton?: boolean
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          casas_decimais?: number
          default_theme?: string
          dias_alerta_atraso?: number
          dias_alerta_vencer?: number
          id?: string
          moeda?: string
          notif_config?: NonNullable<Json>
          prazo_padrao_vencimento?: number
          singleton?: boolean
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      telegram_chats_detectados: {
        Row: {
          chat_id: number
          tipo: string | null
          titulo: string | null
          ultimo_texto: string | null
          visto_em: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          tipo?: string | null
          titulo?: string | null
          ultimo_texto?: string | null
          visto_em?: string
        }
        Update: {
          chat_id?: number
          tipo?: string | null
          titulo?: string | null
          ultimo_texto?: string | null
          visto_em?: string
        }
        Relationships: []
      }
      telegram_destinos: {
        Row: {
          ativo: boolean
          categorias: string[]
          chat_id: number
          cliente_id: string | null
          criado_em: string
          id: string
          nome: string
          somente_alta: boolean
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categorias?: string[]
          chat_id: number
          cliente_id?: string | null
          criado_em?: string
          id?: string
          nome: string
          somente_alta?: boolean
        }
        Update: {
          ativo?: boolean
          categorias?: string[]
          chat_id?: number
          cliente_id?: string | null
          criado_em?: string
          id?: string
          nome?: string
          somente_alta?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "telegram_destinos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_enviados: {
        Row: {
          chat_id: number
          chave: string
          enviado_em: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          chave: string
          enviado_em?: string
        }
        Update: {
          chat_id?: number
          chave?: string
          enviado_em?: string
        }
        Relationships: []
      }
      tipologias_veiculo: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          created_by: string | null
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      treinador_historico: {
        Row: {
          created_at: string
          entrada: NonNullable<Json>
          id: string
          resultado: NonNullable<Json>
          tipo: string
          titulo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entrada?: NonNullable<Json>
          id?: string
          resultado?: NonNullable<Json>
          tipo: string
          titulo?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          entrada?: NonNullable<Json>
          id?: string
          resultado?: NonNullable<Json>
          tipo?: string
          titulo?: string
          user_id?: string
        }
        Relationships: []
      }
      user_permissoes: {
        Row: {
          created_at: string
          id: string
          permissao: Database["public"]["Enums"]["app_permissao"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          permissao: Database["public"]["Enums"]["app_permissao"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          permissao?: Database["public"]["Enums"]["app_permissao"]
          user_id?: string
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
      usuarios_auditoria: {
        Row: {
          acao: string
          actor_email: string | null
          actor_user_id: string | null
          created_at: string
          detalhes: Json | null
          id: string
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          detalhes?: Json | null
          id?: string
          target_user_id: string
        }
        Update: {
          acao?: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          detalhes?: Json | null
          id?: string
          target_user_id?: string
        }
        Relationships: []
      }
      veiculos: {
        Row: {
          agregado: boolean
          ano: number | null
          ativo: boolean
          capacidade_kg: number | null
          chassi: string | null
          cor: string | null
          created_at: string
          crlv_validade: string | null
          id: string
          licenciamento_validade: string | null
          marca: string | null
          modelo: string
          observacoes: string | null
          odometro_atual: number | null
          odometro_atualizado_em: string | null
          placa: string
          proprietario_documento: string | null
          proprietario_nome: string | null
          proprietario_telefone: string | null
          provisao_manutencao_km: number | null
          provisao_pneus_km: number | null
          renavam: string | null
          seguro_validade: string | null
          tipo: Database["public"]["Enums"]["veiculo_tipo"]
          tipologia_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agregado?: boolean
          ano?: number | null
          ativo?: boolean
          capacidade_kg?: number | null
          chassi?: string | null
          cor?: string | null
          created_at?: string
          crlv_validade?: string | null
          id?: string
          licenciamento_validade?: string | null
          marca?: string | null
          modelo: string
          observacoes?: string | null
          odometro_atual?: number | null
          odometro_atualizado_em?: string | null
          placa: string
          proprietario_documento?: string | null
          proprietario_nome?: string | null
          proprietario_telefone?: string | null
          provisao_manutencao_km?: number | null
          provisao_pneus_km?: number | null
          renavam?: string | null
          seguro_validade?: string | null
          tipo?: Database["public"]["Enums"]["veiculo_tipo"]
          tipologia_id?: string | null
          updated_at?: string
        }
        Update: {
          agregado?: boolean
          ano?: number | null
          ativo?: boolean
          capacidade_kg?: number | null
          chassi?: string | null
          cor?: string | null
          created_at?: string
          crlv_validade?: string | null
          id?: string
          licenciamento_validade?: string | null
          marca?: string | null
          modelo?: string
          observacoes?: string | null
          odometro_atual?: number | null
          odometro_atualizado_em?: string | null
          placa?: string
          proprietario_documento?: string | null
          proprietario_nome?: string | null
          proprietario_telefone?: string | null
          provisao_manutencao_km?: number | null
          provisao_pneus_km?: number | null
          renavam?: string | null
          seguro_validade?: string | null
          tipo?: Database["public"]["Enums"]["veiculo_tipo"]
          tipologia_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "veiculos_tipologia_id_fkey"
            columns: ["tipologia_id"]
            isOneToOne: false
            referencedRelation: "tipologias_veiculo"
            referencedColumns: ["id"]
          },
        ]
      }
      viagem_ajustes: {
        Row: {
          created_at: string
          created_by: string | null
          descricao: string
          id: string
          tipo: string
          updated_at: string
          valor_cliente: number
          valor_motorista: number
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          descricao: string
          id?: string
          tipo: string
          updated_at?: string
          valor_cliente?: number
          valor_motorista?: number
          viagem_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          descricao?: string
          id?: string
          tipo?: string
          updated_at?: string
          valor_cliente?: number
          valor_motorista?: number
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "viagem_ajustes_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      viagem_anexos: {
        Row: {
          auditoria_ia: Json | null
          categoria: string
          created_at: string
          created_by: string | null
          descricao: string | null
          id: string
          mime_type: string | null
          ocorrencia_id: string | null
          storage_path: string
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          auditoria_ia?: Json | null
          categoria: string
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          mime_type?: string | null
          ocorrencia_id?: string | null
          storage_path: string
          viagem_id: string
        }
        Update: {
          auditoria_ia?: Json | null
          categoria?: string
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          mime_type?: string | null
          ocorrencia_id?: string | null
          storage_path?: string
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "viagem_anexos_ocorrencia_id_fkey"
            columns: ["ocorrencia_id"]
            isOneToOne: false
            referencedRelation: "viagem_ocorrencias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagem_anexos_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      viagem_auditoria: {
        Row: {
          created_at: string
          detalhes: Json | null
          evento: string
          id: string
          usuario_id: string | null
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detalhes?: Json | null
          evento: string
          id?: string
          usuario_id?: string | null
          viagem_id: string
        }
        Update: {
          created_at?: string
          detalhes?: Json | null
          evento?: string
          id?: string
          usuario_id?: string | null
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "viagem_auditoria_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      viagem_compartilhamentos: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          revogado_em: string | null
          token: string
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          revogado_em?: string | null
          token: string
          viagem_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          revogado_em?: string | null
          token?: string
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "viagem_compartilhamentos_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      viagem_localizacoes: {
        Row: {
          bateria: number | null
          created_at: string
          created_by: string | null
          heading: number | null
          id: string
          latitude: number
          longitude: number
          motorista_id: string | null
          online: boolean | null
          precisao: number | null
          veiculo_id: string | null
          velocidade: number | null
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          bateria?: number | null
          created_at?: string
          created_by?: string | null
          heading?: number | null
          id?: string
          latitude: number
          longitude: number
          motorista_id?: string | null
          online?: boolean | null
          precisao?: number | null
          veiculo_id?: string | null
          velocidade?: number | null
          viagem_id: string
        }
        Update: {
          bateria?: number | null
          created_at?: string
          created_by?: string | null
          heading?: number | null
          id?: string
          latitude?: number
          longitude?: number
          motorista_id?: string | null
          online?: boolean | null
          precisao?: number | null
          veiculo_id?: string | null
          velocidade?: number | null
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "viagem_localizacoes_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagem_localizacoes_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagem_localizacoes_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      viagem_ocorrencias: {
        Row: {
          created_at: string
          created_by: string | null
          descricao: string
          id: string
          local: string | null
          motorista_id: string | null
          observacoes: string | null
          updated_at: string
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          descricao: string
          id?: string
          local?: string | null
          motorista_id?: string | null
          observacoes?: string | null
          updated_at?: string
          viagem_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          descricao?: string
          id?: string
          local?: string | null
          motorista_id?: string | null
          observacoes?: string | null
          updated_at?: string
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "viagem_ocorrencias_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagem_ocorrencias_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      viagem_parada_devolucoes: {
        Row: {
          conferido_em: string | null
          conferido_estoque: boolean
          conferido_por: string | null
          created_at: string
          id: string
          item_descricao: string
          motivo: string
          observacoes: string | null
          parada_id: string
          projeto_roteirizacao_id: string | null
          quantidade: number
          registrado_por: string | null
          tipo: string
          unidade: string | null
          updated_at: string
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          conferido_em?: string | null
          conferido_estoque?: boolean
          conferido_por?: string | null
          created_at?: string
          id?: string
          item_descricao: string
          motivo: string
          observacoes?: string | null
          parada_id: string
          projeto_roteirizacao_id?: string | null
          quantidade?: number
          registrado_por?: string | null
          tipo?: string
          unidade?: string | null
          updated_at?: string
          viagem_id: string
        }
        Update: {
          conferido_em?: string | null
          conferido_estoque?: boolean
          conferido_por?: string | null
          created_at?: string
          id?: string
          item_descricao?: string
          motivo?: string
          observacoes?: string | null
          parada_id?: string
          projeto_roteirizacao_id?: string | null
          quantidade?: number
          registrado_por?: string | null
          tipo?: string
          unidade?: string | null
          updated_at?: string
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "viagem_parada_devolucoes_parada_id_fkey"
            columns: ["parada_id"]
            isOneToOne: false
            referencedRelation: "viagem_paradas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagem_parada_devolucoes_projeto_roteirizacao_id_fkey"
            columns: ["projeto_roteirizacao_id"]
            isOneToOne: false
            referencedRelation: "roteirizacao_projetos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagem_parada_devolucoes_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      viagem_paradas: {
        Row: {
          a_caminho_em: string | null
          chegada_prevista: string | null
          chegou_doca_em: string | null
          cliente: string | null
          created_at: string
          devolucao_em: string | null
          endereco: string
          entrega_origem_id: string | null
          entregue_em: string | null
          id: string
          latitude: number | null
          longitude: number | null
          motivo_devolucao: string | null
          nf: string | null
          observacoes: string | null
          ordem: number
          peso_kg: number | null
          projeto_roteirizacao_id: string | null
          status_entrega: string
          tempo_descarga_min: number | null
          updated_at: string
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          a_caminho_em?: string | null
          chegada_prevista?: string | null
          chegou_doca_em?: string | null
          cliente?: string | null
          created_at?: string
          devolucao_em?: string | null
          endereco: string
          entrega_origem_id?: string | null
          entregue_em?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          motivo_devolucao?: string | null
          nf?: string | null
          observacoes?: string | null
          ordem: number
          peso_kg?: number | null
          projeto_roteirizacao_id?: string | null
          status_entrega?: string
          tempo_descarga_min?: number | null
          updated_at?: string
          viagem_id: string
        }
        Update: {
          a_caminho_em?: string | null
          chegada_prevista?: string | null
          chegou_doca_em?: string | null
          cliente?: string | null
          created_at?: string
          devolucao_em?: string | null
          endereco?: string
          entrega_origem_id?: string | null
          entregue_em?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          motivo_devolucao?: string | null
          nf?: string | null
          observacoes?: string | null
          ordem?: number
          peso_kg?: number | null
          projeto_roteirizacao_id?: string | null
          status_entrega?: string
          tempo_descarga_min?: number | null
          updated_at?: string
          viagem_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "viagem_paradas_projeto_roteirizacao_id_fkey"
            columns: ["projeto_roteirizacao_id"]
            isOneToOne: false
            referencedRelation: "roteirizacao_projetos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagem_paradas_viagem_id_fkey"
            columns: ["viagem_id"]
            isOneToOne: false
            referencedRelation: "viagens"
            referencedColumns: ["id"]
          },
        ]
      }
      viagens: {
        Row: {
          cliente_id: string | null
          codigo: string | null
          comissao_percentual: number | null
          comissao_valor: number | null
          created_at: string
          created_by: string | null
          data_chegada: string | null
          data_prevista_chegada: string | null
          data_prevista_saida: string | null
          data_saida: string | null
          destino_cidade: string | null
          destino_uf: string | null
          distancia_estimada_km: number | null
          finalizada_por: string | null
          frete_faixa_id: string | null
          frete_motorista: number | null
          id: string
          iniciada_por: string | null
          km_final: number | null
          km_inicial: number | null
          motorista_id: string | null
          observacoes: string | null
          observacoes_finais: string | null
          origem_cidade: string | null
          origem_uf: string | null
          outros_custos_estimados: number | null
          pedagio_cliente: number | null
          pedagio_estimado: number | null
          pedagio_motorista: number | null
          provisao_manutencao_km: number | null
          provisao_pneus_km: number | null
          status: Database["public"]["Enums"]["viagem_status"]
          updated_at: string
          usar_tabela_cliente: boolean
          valor_frete: number | null
          veiculo_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          codigo?: string | null
          comissao_percentual?: number | null
          comissao_valor?: number | null
          created_at?: string
          created_by?: string | null
          data_chegada?: string | null
          data_prevista_chegada?: string | null
          data_prevista_saida?: string | null
          data_saida?: string | null
          destino_cidade?: string | null
          destino_uf?: string | null
          distancia_estimada_km?: number | null
          finalizada_por?: string | null
          frete_faixa_id?: string | null
          frete_motorista?: number | null
          id?: string
          iniciada_por?: string | null
          km_final?: number | null
          km_inicial?: number | null
          motorista_id?: string | null
          observacoes?: string | null
          observacoes_finais?: string | null
          origem_cidade?: string | null
          origem_uf?: string | null
          outros_custos_estimados?: number | null
          pedagio_cliente?: number | null
          pedagio_estimado?: number | null
          pedagio_motorista?: number | null
          provisao_manutencao_km?: number | null
          provisao_pneus_km?: number | null
          status?: Database["public"]["Enums"]["viagem_status"]
          updated_at?: string
          usar_tabela_cliente?: boolean
          valor_frete?: number | null
          veiculo_id?: string | null
        }
        Update: {
          cliente_id?: string | null
          codigo?: string | null
          comissao_percentual?: number | null
          comissao_valor?: number | null
          created_at?: string
          created_by?: string | null
          data_chegada?: string | null
          data_prevista_chegada?: string | null
          data_prevista_saida?: string | null
          data_saida?: string | null
          destino_cidade?: string | null
          destino_uf?: string | null
          distancia_estimada_km?: number | null
          finalizada_por?: string | null
          frete_faixa_id?: string | null
          frete_motorista?: number | null
          id?: string
          iniciada_por?: string | null
          km_final?: number | null
          km_inicial?: number | null
          motorista_id?: string | null
          observacoes?: string | null
          observacoes_finais?: string | null
          origem_cidade?: string | null
          origem_uf?: string | null
          outros_custos_estimados?: number | null
          pedagio_cliente?: number | null
          pedagio_estimado?: number | null
          pedagio_motorista?: number | null
          provisao_manutencao_km?: number | null
          provisao_pneus_km?: number | null
          status?: Database["public"]["Enums"]["viagem_status"]
          updated_at?: string
          usar_tabela_cliente?: boolean
          valor_frete?: number | null
          veiculo_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "viagens_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagens_frete_faixa_id_fkey"
            columns: ["frete_faixa_id"]
            isOneToOne: false
            referencedRelation: "frete_faixas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagens_motorista_id_fkey"
            columns: ["motorista_id"]
            isOneToOne: false
            referencedRelation: "motoristas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viagens_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
        ]
      }
      viagens_excluidas: {
        Row: {
          ajustes: NonNullable<Json>
          cliente_nome: string | null
          codigo: string | null
          dados: NonNullable<Json>
          deleted_at: string
          deleted_by: string | null
          id: string
          motorista_nome: string | null
          paradas: NonNullable<Json>
          veiculo_placa: string | null
          viagem_id: string
        }
        ComputedFields: never
        Insert: {
          ajustes?: NonNullable<Json>
          cliente_nome?: string | null
          codigo?: string | null
          dados: NonNullable<Json>
          deleted_at?: string
          deleted_by?: string | null
          id?: string
          motorista_nome?: string | null
          paradas?: NonNullable<Json>
          veiculo_placa?: string | null
          viagem_id: string
        }
        Update: {
          ajustes?: NonNullable<Json>
          cliente_nome?: string | null
          codigo?: string | null
          dados?: NonNullable<Json>
          deleted_at?: string
          deleted_by?: string | null
          id?: string
          motorista_nome?: string | null
          paradas?: NonNullable<Json>
          veiculo_placa?: string | null
          viagem_id?: string
        }
        Relationships: []
      }
      whatsapp_contatos_internos: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          nome: string
          telefone: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome: string
          telefone: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome?: string
          telefone?: string
        }
        Relationships: []
      }
      whatsapp_mensagens: {
        Row: {
          cliente_id: string | null
          contexto_wamid: string | null
          created_at: string
          direcao: string
          erro: string | null
          evento: string | null
          id: string
          motorista_id: string | null
          status: string
          status_em: NonNullable<Json>
          telefone: string
          texto: string | null
          tipo: string
          viagem_id: string | null
          wamid: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          contexto_wamid?: string | null
          created_at?: string
          direcao: string
          erro?: string | null
          evento?: string | null
          id?: string
          motorista_id?: string | null
          status?: string
          status_em?: NonNullable<Json>
          telefone: string
          texto?: string | null
          tipo?: string
          viagem_id?: string | null
          wamid?: string | null
        }
        Update: {
          cliente_id?: string | null
          contexto_wamid?: string | null
          created_at?: string
          direcao?: string
          erro?: string | null
          evento?: string | null
          id?: string
          motorista_id?: string | null
          status?: string
          status_em?: NonNullable<Json>
          telefone?: string
          texto?: string | null
          tipo?: string
          viagem_id?: string | null
          wamid?: string | null
        }
        Relationships: []
      }
      whatsapp_status_eventos: {
        Row: {
          erros: Json | null
          ocorrido_em: string
          status: string
          wamid: string
        }
        ComputedFields: never
        Insert: {
          erros?: Json | null
          ocorrido_em: string
          status: string
          wamid: string
        }
        Update: {
          erros?: Json | null
          ocorrido_em?: string
          status?: string
          wamid?: string
        }
        Relationships: []
      }
      whatsapp_webhook_events: {
        Row: {
          attempts: number
          delivery_id: string
          event: string
          id: string
          next_attempt_at: string
          payload: NonNullable<Json>
          processed_at: string | null
          processing_error: string | null
          received_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          delivery_id: string
          event: string
          id?: string
          next_attempt_at?: string
          payload: NonNullable<Json>
          processed_at?: string | null
          processing_error?: string | null
          received_at?: string
        }
        Update: {
          attempts?: number
          delivery_id?: string
          event?: string
          id?: string
          next_attempt_at?: string
          payload?: NonNullable<Json>
          processed_at?: string | null
          processing_error?: string | null
          received_at?: string
        }
        Relationships: []
      }
      zonas_oficiais_prf_celulas: {
        Row: {
          acidentes: number
          ano: number
          br: string | null
          chave: string
          com_feridos: number
          com_mortos: number
          km: string | null
          lat: number
          lng: number
          municipio: string | null
          pontos: number
          uf: string | null
        }
        ComputedFields: never
        Insert: {
          acidentes?: number
          ano: number
          br?: string | null
          chave: string
          com_feridos?: number
          com_mortos?: number
          km?: string | null
          lat: number
          lng: number
          municipio?: string | null
          pontos?: number
          uf?: string | null
        }
        Update: {
          acidentes?: number
          ano?: number
          br?: string | null
          chave?: string
          com_feridos?: number
          com_mortos?: number
          km?: string | null
          lat?: number
          lng?: number
          municipio?: string | null
          pontos?: number
          uf?: string | null
        }
        Relationships: []
      }
      zonas_oficiais_ssp_anos: {
        Row: {
          ano: number
          gid: number
          populacao: number | null
          roubos: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          gid: number
          populacao?: number | null
          roubos: number
        }
        Update: {
          ano?: number
          gid?: number
          populacao?: number | null
          roubos?: number
        }
        Relationships: []
      }
      zonas_oficiais_ssp_dp: {
        Row: {
          bairro: string
          id_distrito: number
          lat: number
          lng: number
          nome: string
          raio_m: number
        }
        ComputedFields: never
        Insert: {
          bairro: string
          id_distrito: number
          lat: number
          lng: number
          nome: string
          raio_m?: number
        }
        Update: {
          bairro?: string
          id_distrito?: number
          lat?: number
          lng?: number
          nome?: string
          raio_m?: number
        }
        Relationships: []
      }
      zonas_oficiais_ssp_dp_anos: {
        Row: {
          ano: number
          id_distrito: number
          latrocinio: number
          roubo_carga: number
          roubo_outros: number
          roubo_veiculo: number
          transito_feridos: number
          transito_mortes: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          id_distrito: number
          latrocinio?: number
          roubo_carga?: number
          roubo_outros?: number
          roubo_veiculo?: number
          transito_feridos?: number
          transito_mortes?: number
        }
        Update: {
          ano?: number
          id_distrito?: number
          latrocinio?: number
          roubo_carga?: number
          roubo_outros?: number
          roubo_veiculo?: number
          transito_feridos?: number
          transito_mortes?: number
        }
        Relationships: [
          {
            foreignKeyName: "zonas_oficiais_ssp_dp_anos_id_distrito_fkey"
            columns: ["id_distrito"]
            isOneToOne: false
            referencedRelation: "zonas_oficiais_ssp_dp"
            referencedColumns: ["id_distrito"]
          },
        ]
      }
      zonas_oficiais_ssp_regioes: {
        Row: {
          gid: number
          lat: number
          lng: number
          nome: string
          raio_m: number
          uf: string
        }
        ComputedFields: never
        Insert: {
          gid: number
          lat: number
          lng: number
          nome: string
          raio_m: number
          uf?: string
        }
        Update: {
          gid?: number
          lat?: number
          lng?: number
          nome?: string
          raio_m?: number
          uf?: string
        }
        Relationships: []
      }
      zonas_risco: {
        Row: {
          ativo: boolean
          atualizado_em: string | null
          bairro: string | null
          chave: string | null
          cidade: string | null
          created_at: string
          horario_critico: string | null
          id: string
          indice: number | null
          lat: number
          lng: number
          nivel: number
          nome: string
          ocorrencias: number | null
          origem: string
          periodo: string | null
          place_id: string | null
          raio_m: number
          recomendacao: string | null
          tipo: string
          uf: string | null
          updated_at: string
          validado_em: string | null
          validado_por: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          atualizado_em?: string | null
          bairro?: string | null
          chave?: string | null
          cidade?: string | null
          created_at?: string
          horario_critico?: string | null
          id?: string
          indice?: number | null
          lat: number
          lng: number
          nivel?: number
          nome: string
          ocorrencias?: number | null
          origem?: string
          periodo?: string | null
          place_id?: string | null
          raio_m?: number
          recomendacao?: string | null
          tipo?: string
          uf?: string | null
          updated_at?: string
          validado_em?: string | null
          validado_por?: string | null
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string | null
          bairro?: string | null
          chave?: string | null
          cidade?: string | null
          created_at?: string
          horario_critico?: string | null
          id?: string
          indice?: number | null
          lat?: number
          lng?: number
          nivel?: number
          nome?: string
          ocorrencias?: number | null
          origem?: string
          periodo?: string | null
          place_id?: string | null
          raio_m?: number
          recomendacao?: string | null
          tipo?: string
          uf?: string | null
          updated_at?: string
          validado_em?: string | null
          validado_por?: string | null
        }
        Relationships: []
      }
      zonas_risco_importacoes: {
        Row: {
          created_at: string
          erro: string | null
          fonte: string
          id: string
          linhas: number | null
          referencia: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          erro?: string | null
          fonte: string
          id?: string
          linhas?: number | null
          referencia?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          erro?: string | null
          fonte?: string
          id?: string
          linhas?: number | null
          referencia?: string | null
          status?: string
        }
        Relationships: []
      }
      zonas_risco_reportes: {
        Row: {
          bairro: string | null
          comentario: string | null
          created_at: string
          id: string
          lat: number | null
          lng: number | null
          nivel_sugerido: number
          revisado_em: string | null
          revisado_por: string | null
          status: string
          tipo: string
          user_id: string
          zona_id: string | null
        }
        ComputedFields: never
        Insert: {
          bairro?: string | null
          comentario?: string | null
          created_at?: string
          id?: string
          lat?: number | null
          lng?: number | null
          nivel_sugerido?: number
          revisado_em?: string | null
          revisado_por?: string | null
          status?: string
          tipo?: string
          user_id?: string
          zona_id?: string | null
        }
        Update: {
          bairro?: string | null
          comentario?: string | null
          created_at?: string
          id?: string
          lat?: number | null
          lng?: number | null
          nivel_sugerido?: number
          revisado_em?: string | null
          revisado_por?: string | null
          status?: string
          tipo?: string
          user_id?: string
          zona_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "zonas_risco_reportes_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "zonas_risco"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      gerar_notificacoes_alertas: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_primary_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      marcar_atrasados: { Args: Record<PropertyKey, never>; Returns: undefined }
      monitoramento_viagens_ativas: {
        Args: Record<PropertyKey, never>
        Returns: {
          cliente_nome: string
          codigo: string
          data_saida: string
          destino_cidade: string
          destino_uf: string
          id: string
          km_inicial: number
          motorista_foto: string
          motorista_id: string
          motorista_nome: string
          motorista_telefone: string
          origem_cidade: string
          origem_uf: string
          veiculo_agregado: boolean
          veiculo_id: string
          veiculo_marca: string
          veiculo_modelo: string
          veiculo_placa: string
        }[]
      }
      motorista_salvar_empresa: {
        Args: { _cnpj: string; _razao: string; _rntrc: string }
        Returns: undefined
      }
      quinzena_fim: { Args: { _d: string }; Returns: string }
      recalcular_zonas_oficiais: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      recalcular_zonas_oficiais_base: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      sos_encerrar: { Args: { _aviso_id?: string }; Returns: number }
      viagem_dia_operacao: { Args: { _viagem_id: string }; Returns: string }
      viagem_excluir: { Args: { _viagem_id: string }; Returns: string }
      viagem_restaurar: { Args: { _arquivo_id: string }; Returns: string }
      viagem_total_cliente: { Args: { _viagem_id: string }; Returns: number }
      viagem_total_motorista: { Args: { _viagem_id: string }; Returns: number }
    }
    Enums: {
      app_permissao: "roteirizador"
      app_role:
        | "administrador"
        | "financeiro"
        | "gestor"
        | "motorista"
        | "monitor"
      checklist_tipo: "saida" | "chegada"
      financeiro_status: "pendente" | "pago" | "atrasado" | "cancelado"
      financeiro_tipo: "receber" | "pagar"
      forma_pagamento:
        | "dinheiro"
        | "pix"
        | "boleto"
        | "ted"
        | "cartao_credito"
        | "cartao_debito"
        | "cheque"
        | "outro"
      fornecedor_categoria:
        | "combustivel"
        | "manutencao"
        | "pneu"
        | "seguro"
        | "peca"
        | "servico"
        | "outros"
      pessoa_tipo: "pf" | "pj"
      plano_tipo: "receita" | "despesa" | "outros"
      prazo_pagamento:
        | "a_vista"
        | "semanal"
        | "quinzenal_imediato"
        | "quinzenal_casa"
        | "dias"
      veiculo_tipo:
        | "cavalo"
        | "carreta"
        | "truck"
        | "toco"
        | "van"
        | "utilitario"
        | "outro"
        | "vuc"
        | "fiorino"
        | "tres_quartos"
        | "bitruck"
      viagem_status: "planejada" | "em_andamento" | "concluida" | "cancelada"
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
      app_permissao: ["roteirizador"],
      app_role: [
        "administrador",
        "financeiro",
        "gestor",
        "motorista",
        "monitor",
      ],
      checklist_tipo: ["saida", "chegada"],
      financeiro_status: ["pendente", "pago", "atrasado", "cancelado"],
      financeiro_tipo: ["receber", "pagar"],
      forma_pagamento: [
        "dinheiro",
        "pix",
        "boleto",
        "ted",
        "cartao_credito",
        "cartao_debito",
        "cheque",
        "outro",
      ],
      fornecedor_categoria: [
        "combustivel",
        "manutencao",
        "pneu",
        "seguro",
        "peca",
        "servico",
        "outros",
      ],
      pessoa_tipo: ["pf", "pj"],
      plano_tipo: ["receita", "despesa", "outros"],
      prazo_pagamento: [
        "a_vista",
        "semanal",
        "quinzenal_imediato",
        "quinzenal_casa",
        "dias",
      ],
      veiculo_tipo: [
        "cavalo",
        "carreta",
        "truck",
        "toco",
        "van",
        "utilitario",
        "outro",
        "vuc",
        "fiorino",
        "tres_quartos",
        "bitruck",
      ],
      viagem_status: ["planejada", "em_andamento", "concluida", "cancelada"],
    },
  },
} as const
