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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          created_at: string
          ends_at: string | null
          id: string
          kind: string
          location: string | null
          note: string | null
          owner_id: string
          practice_appointment_id: string | null
          pet_id: string
          starts_at: string
          status: string
          title: string
        }
        Insert: {
          created_at?: string
          ends_at?: string | null
          id?: string
          kind?: string
          location?: string | null
          note?: string | null
          owner_id?: string
          pet_id: string
          starts_at: string
          status?: string
          title: string
        }
        Update: {
          ends_at?: string | null
          kind?: string
          location?: string | null
          note?: string | null
          starts_at?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_claims: {
        Row: {
          amount: number
          claim_date: string
          created_at: string
          document_id: string | null
          id: string
          insurance_id: string
          note: string | null
          owner_id: string
          pet_id: string
          reimbursed_amount: number | null
          status: string
          title: string
        }
        Insert: {
          amount: number
          claim_date?: string
          created_at?: string
          document_id?: string | null
          id?: string
          insurance_id: string
          note?: string | null
          owner_id?: string
          pet_id: string
          reimbursed_amount?: number | null
          status?: string
          title: string
        }
        Update: {
          amount?: number
          claim_date?: string
          document_id?: string | null
          note?: string | null
          reimbursed_amount?: number | null
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurance_claims_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "pet_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insurance_claims_insurance_id_pet_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "pet_insurances"
            referencedColumns: ["id"]
          },
        ]
      }
      medication_doses: {
        Row: {
          given_at: string
          given_by: string
          id: string
          medication_id: string
          pet_id: string
          scheduled_on: string
          scheduled_time: string
        }
        Insert: {
          given_at?: string
          given_by?: string
          id?: string
          medication_id: string
          pet_id: string
          scheduled_on: string
          scheduled_time: string
        }
        Update: {
          [_ in never]: never
        }
        Relationships: [
          {
            foreignKeyName: "medication_doses_med"
            columns: ["medication_id", "pet_id"]
            isOneToOne: false
            referencedRelation: "pet_medications"
            referencedColumns: ["id", "pet_id"]
          },
        ]
      }
      notification_prefs: {
        Row: {
          appointments: boolean
          medication: boolean
          practice: boolean
          reminder_time: string
          reminders: boolean
          routine: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          appointments?: boolean
          medication?: boolean
          practice?: boolean
          reminder_time?: string
          reminders?: boolean
          routine?: boolean
          updated_at?: string
          user_id?: string
        }
        Update: {
          appointments?: boolean
          medication?: boolean
          practice?: boolean
          reminder_time?: string
          reminders?: boolean
          routine?: boolean
        }
        Relationships: []
      }
      notifications: {
        Row: {
          category: string
          created_at: string
          id: string
          info: Json
          kind: string
          pet_id: string | null
          pet_name: string | null
          practice_id: string | null
          read_at: string | null
          ref_id: string | null
          slot: string
          subject: string | null
          url: string
          user_id: string
        }
        Insert: {
          category: string
          kind: string
          slot: string
          url: string
          user_id: string
        }
        Update: {
          read_at?: string | null
        }
        Relationships: []
      }
      pet_documents: {
        Row: {
          category: string
          created_at: string
          doc_date: string | null
          id: string
          mime_type: string
          owner_id: string
          pet_id: string
          size_bytes: number
          storage_path: string
          title: string
        }
        Insert: {
          category?: string
          created_at?: string
          doc_date?: string | null
          id?: string
          mime_type: string
          owner_id?: string
          pet_id: string
          size_bytes: number
          storage_path: string
          title: string
        }
        Update: {
          category?: string
          doc_date?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "pet_documents_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_insurances: {
        Row: {
          created_at: string
          deductible: number | null
          holder_name: string | null
          id: string
          insurer: string
          note: string | null
          owner_id: string
          pet_id: string
          policy_no: string
          reimbursement_pct: number | null
          submission: string | null
        }
        Insert: {
          created_at?: string
          deductible?: number | null
          holder_name?: string | null
          id?: string
          insurer: string
          note?: string | null
          owner_id?: string
          pet_id: string
          policy_no: string
          reimbursement_pct?: number | null
          submission?: string | null
        }
        Update: {
          deductible?: number | null
          holder_name?: string | null
          insurer?: string
          note?: string | null
          policy_no?: string
          reimbursement_pct?: number | null
          submission?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pet_insurances_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_invite_pets: {
        Row: {
          invite_id: string
          pet_id: string
        }
        Insert: {
          invite_id: string
          pet_id: string
        }
        Update: {
          invite_id?: string
          pet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pet_invite_pets_invite_id_fkey"
            columns: ["invite_id"]
            isOneToOne: false
            referencedRelation: "pet_invites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pet_invite_pets_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_invites: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          created_by: string
          expires_at: string
          id: string
          invitee_name: string
          role: string
          token: string
        }
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          created_by?: string
          expires_at?: string
          id?: string
          invitee_name: string
          role?: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          created_by?: string
          expires_at?: string
          id?: string
          invitee_name?: string
          role?: string
          token?: string
        }
        Relationships: []
      }
      pet_medications: {
        Row: {
          amount: number
          created_at: string
          dosage_text: string | null
          ends_on: string | null
          frequency: string
          id: string
          intake_hint: string
          name: string
          note: string | null
          owner_id: string
          pet_id: string
          prescribed_by: string | null
          reason: string | null
          remind: boolean
          source: string
          starts_on: string
          stopped_on: string | null
          times: string[]
          unit: string
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          ends_on?: string | null
          frequency?: string
          id?: string
          intake_hint?: string
          name: string
          note?: string | null
          owner_id?: string
          pet_id: string
          prescribed_by?: string | null
          reason?: string | null
          remind?: boolean
          source?: string
          starts_on?: string
          stopped_on?: string | null
          times?: string[]
          unit: string
          updated_at?: string
        }
        Update: {
          amount?: number
          ends_on?: string | null
          frequency?: string
          intake_hint?: string
          name?: string
          note?: string | null
          prescribed_by?: string | null
          reason?: string | null
          remind?: boolean
          starts_on?: string
          stopped_on?: string | null
          times?: string[]
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "pet_medications_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_members: {
        Row: {
          created_at: string
          pet_id: string
          role: string
          user_id: string
        }
        Insert: {
          created_at?: string
          pet_id: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          pet_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pet_members_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      pets: {
        Row: {
          allergies: string | null
          birth_date: string | null
          breed: string | null
          cat_outdoor: boolean | null
          chip_no: string | null
          created_at: string
          deceased: boolean
          emergency_contact: string | null
          id: string
          medications: string | null
          name: string
          owner_phone: string | null
          owner_id: string
          photo_path: string | null
          sex: string | null
          species: string
          species_other: string | null
          stable: string | null
          updated_at: string
          vet_name: string | null
          vet_phone: string | null
        }
        Insert: {
          allergies?: string | null
          birth_date?: string | null
          breed?: string | null
          cat_outdoor?: boolean | null
          chip_no?: string | null
          created_at?: string
          deceased?: boolean
          emergency_contact?: string | null
          id?: string
          medications?: string | null
          name: string
          owner_phone?: string | null
          owner_id?: string
          photo_path?: string | null
          sex?: string | null
          species: string
          species_other?: string | null
          stable?: string | null
          updated_at?: string
          vet_name?: string | null
          vet_phone?: string | null
        }
        Update: {
          allergies?: string | null
          birth_date?: string | null
          breed?: string | null
          cat_outdoor?: boolean | null
          chip_no?: string | null
          created_at?: string
          deceased?: boolean
          emergency_contact?: string | null
          id?: string
          medications?: string | null
          name?: string
          owner_phone?: string | null
          owner_id?: string
          photo_path?: string | null
          sex?: string | null
          species?: string
          species_other?: string | null
          stable?: string | null
          updated_at?: string
          vet_name?: string | null
          vet_phone?: string | null
        }
        Relationships: []
      }
      postal_codes: {
        Row: {
          lat: number
          lon: number
          place: string | null
          postcode: string
        }
        Insert: {
          lat: number
          lon: number
          place?: string | null
          postcode: string
        }
        Update: {
          [_ in never]?: never
        }
        Relationships: [
        ]
      }
      practice_favorites: {
        Row: {
          created_at: string
          practice_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          practice_id: string
          user_id?: string
        }
        Update: {
          [_ in never]?: never
        }
        Relationships: [
          {
            foreignKeyName: "practice_favorites_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practices"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_invite_requests: {
        Row: {
          created_at: string
          practice_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          practice_id: string
          user_id?: string
        }
        Update: {
          [_ in never]?: never
        }
        Relationships: [
          {
            foreignKeyName: "practice_invite_requests_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practices"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_profiles: {
        Row: {
          focus: string[]
          practice_id: string
          services: string[]
          species: string[]
          titles: string[]
          titles_verified: boolean
          updated_at: string
        }
        Insert: {
          focus?: string[]
          practice_id: string
          services?: string[]
          species?: string[]
          titles?: string[]
          titles_verified?: boolean
          updated_at?: string
        }
        Update: {
          [_ in never]?: never
        }
        Relationships: [
          {
            foreignKeyName: "practice_profiles_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practices"
            referencedColumns: ["id"]
          },
        ]
      }
      practices: {
        Row: {
          active: boolean
          city: string | null
          country: string | null
          created_at: string
          email: string | null
          housenumber: string | null
          id: string
          last_seen_at: string
          lat: number
          lon: number
          name: string
          opening_hours: string | null
          osm_id: number | null
          osm_type: string | null
          phone: string | null
          postcode: string | null
          registered: boolean
          source: string
          street: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          active?: boolean
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          housenumber?: string | null
          id?: string
          last_seen_at?: string
          lat: number
          lon: number
          name: string
          opening_hours?: string | null
          osm_id?: number | null
          osm_type?: string | null
          phone?: string | null
          postcode?: string | null
          registered?: boolean
          source?: string
          street?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          [_ in never]?: never
        }
        Relationships: [
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          language: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          id: string
          language?: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          language?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          device_label: string | null
          endpoint: string
          failures: number
          id: string
          last_ok_at: string | null
          p256dh: string
          user_id: string
        }
        Insert: {
          auth: string
          created_at?: string
          device_label?: string | null
          endpoint: string
          failures?: number
          id?: string
          last_ok_at?: string | null
          p256dh: string
          user_id?: string
        }
        Update: {
          [_ in never]: never
        }
        Relationships: []
      }
      reminders: {
        Row: {
          created_at: string
          done_at: string | null
          due_on: string
          id: string
          kind: string
          last_done_on: string | null
          note: string | null
          owner_id: string
          pet_id: string
          repeat_days: number | null
          title: string
        }
        Insert: {
          created_at?: string
          done_at?: string | null
          due_on: string
          id?: string
          kind?: string
          last_done_on?: string | null
          note?: string | null
          owner_id?: string
          pet_id: string
          repeat_days?: number | null
          title: string
        }
        Update: {
          done_at?: string | null
          due_on?: string
          kind?: string
          last_done_on?: string | null
          note?: string | null
          repeat_days?: number | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "reminders_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      routine_done: {
        Row: {
          created_at: string
          done_on: string
          id: string
          owner_id: string
          routine_item_id: string
        }
        Insert: {
          created_at?: string
          done_on?: string
          id?: string
          owner_id?: string
          routine_item_id: string
        }
        Update: {
          created_at?: string
          done_on?: string
          id?: string
          owner_id?: string
          routine_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "routine_done_routine_item_id_fkey"
            columns: ["routine_item_id"]
            isOneToOne: false
            referencedRelation: "routine_items"
            referencedColumns: ["id"]
          },
        ]
      }
      routine_items: {
        Row: {
          created_at: string
          id: string
          kind: string
          label: string | null
          owner_id: string
          pet_id: string
          reminder_on: boolean
          repeat: string
          time_of_day: string
        }
        Insert: {
          created_at?: string
          id?: string
          kind: string
          label?: string | null
          owner_id?: string
          pet_id: string
          reminder_on?: boolean
          repeat?: string
          time_of_day: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          label?: string | null
          owner_id?: string
          pet_id?: string
          reminder_on?: boolean
          repeat?: string
          time_of_day?: string
        }
        Relationships: [
          {
            foreignKeyName: "routine_items_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      sitter_access: {
        Row: {
          care_notes: string | null
          created_at: string
          feeding: string | null
          id: string
          owner_id: string
          pet_id: string
          revoked_at: string | null
          sitter_name: string
          token: string
          valid_from: string
          valid_to: string
        }
        Insert: {
          care_notes?: string | null
          created_at?: string
          feeding?: string | null
          id?: string
          owner_id?: string
          pet_id: string
          revoked_at?: string | null
          sitter_name: string
          token?: string
          valid_from: string
          valid_to: string
        }
        Update: {
          care_notes?: string | null
          feeding?: string | null
          revoked_at?: string | null
          sitter_name?: string
          valid_from?: string
          valid_to?: string
        }
        Relationships: [
          {
            foreignKeyName: "sitter_access_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      vaccinations: {
        Row: {
          created_at: string
          given_on: string | null
          id: string
          name: string
          owner_id: string
          pet_id: string
          source: string
          valid_until: string | null
        }
        Insert: {
          created_at?: string
          given_on?: string | null
          id?: string
          name: string
          owner_id?: string
          pet_id: string
          source?: string
          valid_until?: string | null
        }
        Update: {
          created_at?: string
          given_on?: string | null
          id?: string
          name?: string
          owner_id?: string
          pet_id?: string
          source?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vaccinations_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_title_proofs: {
        Row: { id: string; practice_id: string; title: string; person_name: string; path: string; mime: string; size: number; uploaded_by: string | null; created_at: string; read_status: string; reading: Json | null; read_at: string | null; decision: string | null; decision_reason: string | null; decided_by: string | null; decided_at: string | null; file_deleted_at: string | null }
        Insert: never
        Update: never
        Relationships: []
      }
      practice_staff_invites: {
        Row: { id: string; practice_id: string; email: string; name: string; role: string; invited_by: string | null; created_at: string; expires_at: string; accepted_at: string | null; accepted_by: string | null; revoked_at: string | null }
        Insert: never
        Update: never
        Relationships: []
      }
      staff_roles: {
        Row: { user_id: string; role: string; created_at: string }
        Insert: { user_id: string; role: string; created_at?: string }
        Update: { user_id?: string; role?: string; created_at?: string }
        Relationships: []
      }
      staff_audit: {
        Row: { id: number; staff_id: string | null; action: string; target_user_id: string | null; reason: string | null; created_at: string }
        Insert: { id?: number; staff_id?: string | null; action: string; target_user_id?: string | null; reason?: string | null; created_at?: string }
        Update: { id?: number; staff_id?: string | null; action?: string; target_user_id?: string | null; reason?: string | null; created_at?: string }
        Relationships: []
      }
      support_tickets: {
        Row: { id: string; user_id: string | null; sender: string | null; subject: string; body: string; status: string; staff_note: string | null; created_by_staff: string | null; created_at: string; updated_at: string }
        Insert: { id?: string; user_id?: string | null; sender?: string | null; subject: string; body: string; status?: string; staff_note?: string | null; created_by_staff?: string | null; created_at?: string; updated_at?: string }
        Update: { id?: string; user_id?: string | null; sender?: string | null; subject?: string; body?: string; status?: string; staff_note?: string | null; created_by_staff?: string | null; created_at?: string; updated_at?: string }
        Relationships: []
      }
      account_status: {
        Row: { user_id: string; status: string; reason: string | null; changed_by: string | null; changed_at: string }
        Insert: { user_id: string; status?: string; reason?: string | null; changed_by?: string | null; changed_at?: string }
        Update: { user_id?: string; status?: string; reason?: string | null; changed_by?: string | null; changed_at?: string }
        Relationships: []
      }
      announcements: {
        Row: { id: string; body: string; starts_at: string; ends_at: string; created_by: string | null; created_at: string }
        Insert: { id?: string; body: string; starts_at: string; ends_at: string; created_by?: string | null; created_at?: string }
        Update: { id?: string; body?: string; starts_at?: string; ends_at?: string; created_by?: string | null; created_at?: string }
        Relationships: []
      }
      announcement_dismissals: {
        Row: { user_id: string; announcement_id: string; dismissed_at: string }
        Insert: { user_id?: string; announcement_id: string; dismissed_at?: string }
        Update: { user_id?: string; announcement_id?: string; dismissed_at?: string }
        Relationships: []
      }
      pet_history: {
        Row: {
          allergies: string | null
          chronic: string | null
          neutered: string | null
          origin: string | null
          other: string | null
          past_illness: string | null
          past_medication: string | null
          pet_id: string
          previous_practice: string | null
          surgeries: string | null
          travel: string | null
          updated_at: string
          updated_by: string | null
          housing: string | null
          with_since: string | null
        }
        Insert: {
          allergies?: string | null
          chronic?: string | null
          neutered?: string | null
          origin?: string | null
          other?: string | null
          past_illness?: string | null
          past_medication?: string | null
          pet_id: string
          previous_practice?: string | null
          surgeries?: string | null
          travel?: string | null
          updated_at?: string
          updated_by?: string | null
          housing?: string | null
          with_since?: string | null
        }
        Update: {
          allergies?: string | null
          chronic?: string | null
          neutered?: string | null
          origin?: string | null
          other?: string | null
          past_illness?: string | null
          past_medication?: string | null
          previous_practice?: string | null
          surgeries?: string | null
          travel?: string | null
          updated_at?: string
          updated_by?: string | null
          housing?: string | null
          with_since?: string | null
        }
        Relationships: []
      }
      vital_values: {
        Row: {
          context: string | null
          created_at: string
          id: string
          kind: string
          measured_at: string
          note: string | null
          owner_id: string
          pet_id: string
          source: string
          value: number
        }
        Insert: {
          context?: string | null
          created_at?: string
          id?: string
          kind: string
          measured_at?: string
          note?: string | null
          owner_id?: string
          pet_id: string
          source?: string
          value: number
        }
        Update: {
          context?: string | null
          created_at?: string
          id?: string
          kind?: string
          measured_at?: string
          note?: string | null
          owner_id?: string
          pet_id?: string
          source?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "vital_values_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      weights: {
        Row: {
          created_at: string
          id: string
          kg: number
          measured_on: string
          owner_id: string
          pet_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          kg: number
          measured_on?: string
          owner_id?: string
          pet_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kg?: number
          measured_on?: string
          owner_id?: string
          pet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "weights_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      pet_practice_code: {
        Args: { p_pet: string; p_renew?: boolean }
        Returns: { code: string; expires_at: string }[]
      }
      owner_practice_access: {
        Args: Record<PropertyKey, never>
        Returns: { pet_id: string; pet_name: string; practice_id: string; practice_name: string; city: string | null; source: string; created_at: string }[]
      }
      owner_revoke_practice: {
        Args: { p_pet: string; p_practice: string }
        Returns: undefined
      }
      owner_access_requests: {
        Args: Record<PropertyKey, never>
        Returns: { id: string; practice_name: string; city: string | null; note: string | null; created_at: string }[]
      }
      owner_answer_request: {
        Args: { p_id: string; p_accept: boolean; p_pets: string[] }
        Returns: number
      }
      practice_redeem_code: {
        Args: { p_code: string }
        Returns: string | null
      }
      practice_request_access: {
        Args: { p_email: string; p_note: string }
        Returns: undefined
      }
      practice_record: {
        Args: { p_pet: string }
        Returns: Json
      }
      practice_entry_log: {
        Args: { p_pet: string; p_entry?: string }
        Returns: { action: string; reason: string | null; note: string | null; before: Json | null; after: Json | null; actor_name: string; created_at: string }[]
      }
      practice_add_entry: {
        Args: { p_pet: string; p_kind: string; p_data: Json }
        Returns: string
      }
      practice_confirm_vaccination: {
        Args: { p_pet: string; p_id: string }
        Returns: undefined
      }
      practice_correct_entry: {
        Args: { p_entry: string; p_data: Json; p_reason: string; p_note?: string }
        Returns: undefined
      }
      practice_end_medication: {
        Args: { p_entry: string }
        Returns: undefined
      }
      practice_void_entry: {
        Args: { p_entry: string; p_reason: string; p_note?: string }
        Returns: undefined
      }
      practice_restore_entry: {
        Args: { p_entry: string }
        Returns: undefined
      }
      practice_update_master: {
        Args: { p_pet: string; p_data: Json; p_reason: string; p_note?: string }
        Returns: undefined
      }
      practice_set_history_note: {
        Args: { p_pet: string; p_text: string }
        Returns: undefined
      }
      practice_issue_certificate: {
        Args: { p_pet: string }
        Returns: string
      }
      pet_vaccination_certificate: {
        Args: { p_pet: string }
        Returns: Json
      }
      pet_practice_entries: {
        Args: { p_pet: string }
        Returns: Json
      }
      practice_create_patient_invite: {
        Args: { p_owner: Json; p_pet: Json }
        Returns: { invite_id: string; code: string; email: string; owner_name: string; pet_name: string; practice_name: string; expires_at: string }[]
      }
      practice_resend_patient_invite: {
        Args: { p_id: string }
        Returns: { invite_id: string; code: string; email: string; owner_name: string; pet_name: string; practice_name: string; expires_at: string }[]
      }
      practice_revoke_patient_invite: {
        Args: { p_id: string }
        Returns: undefined
      }
      practice_patient_invites: {
        Args: Record<PropertyKey, never>
        Returns: { id: string; owner_name: string; email: string; pet_name: string; species: string; species_other: string | null; status: string; code: string | null; created_at: string; expires_at: string; answered_at: string | null; pet_id: string | null; by_name: string }[]
      }
      owner_patient_invites: {
        Args: Record<PropertyKey, never>
        Returns: { id: string; practice_name: string; city: string | null; pet: Json; owner_name: string; created_at: string; expires_at: string }[]
      }
      owner_patient_invite_by_code: {
        Args: { p_code: string }
        Returns: { id: string; practice_name: string; city: string | null; pet: Json; owner_name: string; created_at: string; expires_at: string }[]
      }
      owner_answer_patient_invite: {
        Args: { p_id: string; p_accept: boolean; p_consent?: boolean; p_code?: string }
        Returns: string | null
      }
      practice_schedule: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      practice_save_hours: {
        Args: { p_hours: Json }
        Returns: undefined
      }
      practice_save_appointment_type: {
        Args: { p_id: string; p_name: string; p_minutes: number; p_online: boolean }
        Returns: string
      }
      practice_remove_appointment_type: {
        Args: { p_id: string }
        Returns: undefined
      }
      practice_add_absence: {
        Args: { p_from: string; p_to: string; p_reason: string }
        Returns: string
      }
      practice_remove_absence: {
        Args: { p_id: string }
        Returns: undefined
      }
      practice_set_booking_window: {
        Args: { p_weeks: number }
        Returns: undefined
      }
      practice_set_online_booking: {
        Args: { p_on: boolean }
        Returns: undefined
      }
      practice_confirm_appointment: {
        Args: { p_id: string }
        Returns: undefined
      }
      booking_practices: {
        Args: { p_query?: string }
        Returns: { id: string; name: string; street: string | null; housenumber: string | null; postcode: string | null; city: string | null; phone: string | null; linked: boolean }[]
      }
      booking_options: {
        Args: { p_practice: string }
        Returns: Json
      }
      booking_free_slots: {
        Args: { p_practice: string; p_type: string; p_from: string; p_days?: number }
        Returns: string[]
      }
      owner_book_appointment: {
        Args: { p: Json }
        Returns: string
      }
      owner_practice_bookings: {
        Args: Record<PropertyKey, never>
        Returns: { appointment_id: string; status: string; source: string; practice_name: string; practice_phone: string | null; cancel_reason: string | null; cancel_note: string | null; can_cancel: boolean; alternatives: string[] | null; reminders: string[]; can_move: boolean; practice_id: string; owner_note: string | null; moved_from: string | null; minutes: number }[]
      }
      practice_send_message: {
        Args: { p_pet: string; p_text: string }
        Returns: string
      }
      owner_reply_message: {
        Args: { p_id: string; p_text: string }
        Returns: undefined
      }
      owner_decline_offer: {
        Args: { p_id: string }
        Returns: undefined
      }
      owner_request_other_time: {
        Args: { p_id: string; p_days: string[]; p_next_week: boolean; p_daypart: string; p_note: string | null }
        Returns: undefined
      }
      push_quick_action: {
        Args: { p_token: string; p_action: string }
        Returns: Json
      }
      owner_move_slots: {
        Args: { p_appointment: string; p_from: string; p_days?: number }
        Returns: string[]
      }
      owner_move_booking: {
        Args: { p_appointment: string; p_slot: string; p_note?: string | null }
        Returns: undefined
      }
      practice_booking_info: {
        Args: { p_ids: string[] }
        Returns: { directory_id: string; practice_id: string; online: boolean; next_slot: string | null }[]
      }
      practice_set_reminders: {
        Args: { p_48h: boolean; p_2h: boolean }
        Returns: undefined
      }
      practice_waitlist: {
        Args: Record<PropertyKey, never>
        Returns: { id: string; pet_label: string; owner_label: string; type_name: string; wish_day: string | null; status: string; offered_at: string | null; created_at: string }[]
      }
      practice_waitlist_remove: {
        Args: { p_id: string }
        Returns: undefined
      }
      waitlist_join: {
        Args: { p: Json }
        Returns: string
      }
      owner_waitlist: {
        Args: Record<PropertyKey, never>
        Returns: { id: string; practice_id: string; practice_name: string; pet_id: string; pet_name: string; type_name: string; wish_day: string | null; status: string; offered_at: string | null; can_take: boolean }[]
      }
      waitlist_leave: {
        Args: { p_id: string }
        Returns: undefined
      }
      practice_billing: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      practice_save_billing_settings: {
        Args: { p: Json }
        Returns: undefined
      }
      practice_catalog_publish: {
        Args: { p: Json }
        Returns: string
      }
      practice_invoices: {
        Args: Record<PropertyKey, never>
        Returns: Json[]
      }
      practice_invoice: {
        Args: { p_id: string }
        Returns: Json
      }
      practice_invoice_create: {
        Args: { p: Json }
        Returns: string
      }
      practice_bill_packages: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      practice_save_bill_package: {
        Args: { p: Json }
        Returns: string
      }
      practice_delete_bill_package: {
        Args: { p_id: string }
        Returns: undefined
      }
      practice_invoice_save: {
        Args: { p_id: string; p: Json }
        Returns: undefined
      }
      practice_invoice_discard: {
        Args: { p_id: string }
        Returns: undefined
      }
      practice_invoice_finalize: {
        Args: { p_id: string }
        Returns: string
      }
      practice_invoice_pay: {
        Args: { p_id: string; p_date: string; p_method: string }
        Returns: undefined
      }
      practice_invoice_unpay: {
        Args: { p_id: string }
        Returns: undefined
      }
      practice_invoice_remind: {
        Args: { p_id: string; p_pay_by: string; p_note?: string | null }
        Returns: Json
      }
      practice_invoice_cancel: {
        Args: { p_id: string; p_reason: string }
        Returns: string
      }
      owner_invoices: {
        Args: Record<PropertyKey, never>
        Returns: Json[]
      }
      owner_invoice: {
        Args: { p_id: string }
        Returns: Json
      }
      my_billing_address: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      save_billing_address: {
        Args: { p: Json }
        Returns: undefined
      }
      practice_recalls: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      practice_send_recall: {
        Args: { p_vaccination: string }
        Returns: undefined
      }
      practice_send_all_recalls: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      practice_set_recall_auto: {
        Args: { p_on: boolean }
        Returns: undefined
      }
      practice_inquiries: {
        Args: Record<PropertyKey, never>
        Returns: { id: string; pet_id: string; has_access: boolean; pet_label: string; owner_label: string; topic: string; urgency: string; message: string; status: string; reply: string | null; replied_at: string | null; replied_by_name: string | null; offered_slots: string[] | null; offered_type_name: string | null; booked_appointment_id: string | null; created_at: string }[]
      }
      practice_reply_inquiry: {
        Args: { p_id: string; p_text: string }
        Returns: undefined
      }
      practice_offer_inquiry: {
        Args: { p_id: string; p_type_id: string; p_slots: string[] }
        Returns: undefined
      }
      practice_close_inquiry: {
        Args: { p_id: string }
        Returns: undefined
      }
      owner_inquiry_targets: {
        Args: Record<PropertyKey, never>
        Returns: { pet_id: string; pet_name: string; practice_id: string; practice_name: string; practice_phone: string | null }[]
      }
      owner_send_inquiry: {
        Args: { p: Json }
        Returns: string
      }
      owner_inquiries: {
        Args: Record<PropertyKey, never>
        Returns: { id: string; pet_id: string; pet_name: string; practice_name: string; practice_phone: string | null; topic: string; urgency: string; message: string; status: string; reply: string | null; replied_at: string | null; offered_slots: string[] | null; offered_type_name: string | null; can_edit: boolean; created_at: string }[]
      }
      owner_take_inquiry_slot: {
        Args: { p_id: string; p_slot: string }
        Returns: string
      }
      owner_close_inquiry: {
        Args: { p_id: string }
        Returns: undefined
      }
      waitlist_take: {
        Args: { p_id: string }
        Returns: string | null
      }
      owner_take_alternative: {
        Args: { p_appointment: string; p_slot: string }
        Returns: string
      }
      owner_cancel_booking: {
        Args: { p_appointment: string; p_reason?: string | null; p_note?: string | null }
        Returns: undefined
      }
      practice_appointments: {
        Args: Record<PropertyKey, never>
        Returns: { id: string; pet_id: string | null; has_access: boolean; pet_label: string; owner_label: string; phone: string | null; type_id: string | null; type_name: string; starts_at: string; minutes: number; status: string; source: string; new_client: boolean; note: string | null; cancel_reason: string | null; cancel_note: string | null; overridden: boolean; created_by_name: string; created_at: string; owner_note: string | null; moved_from: string | null }[]
      }
      practice_appointment_check: {
        Args: { p_starts_at: string; p_minutes: number; p_exclude?: string }
        Returns: Json
      }
      practice_free_slots: {
        Args: { p_minutes: number; p_from: string; p_days?: number; p_limit?: number; p_exclude?: string }
        Returns: string[]
      }
      practice_book_appointment: {
        Args: { p: Json; p_force?: boolean }
        Returns: string
      }
      practice_move_appointment: {
        Args: { p_id: string; p_starts_at: string; p_force?: boolean }
        Returns: undefined
      }
      practice_cancel_appointment: {
        Args: { p_id: string; p_reason: string; p_note?: string; p_alternatives?: boolean }
        Returns: undefined
      }
      practice_mark_appointment: {
        Args: { p_id: string; p_attended: boolean }
        Returns: undefined
      }
      practice_requests: {
        Args: Record<PropertyKey, never>
        Returns: { id: string; email: string; note: string | null; status: string; pets_granted: number; created_at: string; expires_at: string; answered_at: string | null }[]
      }
      practice_patients: {
        Args: Record<PropertyKey, never>
        Returns: { pet_id: string; name: string; species: string | null; species_other: string | null; breed: string | null; sex: string | null; birth_date: string | null; deceased: boolean | null; owner_name: string | null; next_vacc_name: string | null; next_vacc_due: string | null; source: string; granted_at: string }[]
      }
      practice_patient: {
        Args: { p_pet: string }
        Returns: Json
      }
      practice_me: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      practice_directory_search: {
        Args: { p_q: string; p_country?: string }
        Returns: { id: string; name: string; street: string | null; housenumber: string | null; postcode: string | null; city: string | null; phone: string | null; website: string | null; email: string | null; opening_hours: string | null }[]
      }
      practice_register: {
        Args: { p_directory_id: string | null; p: Json }
        Returns: string
      }
      practice_update_profile: {
        Args: { p: Json }
        Returns: undefined
      }
      practice_team: {
        Args: Record<PropertyKey, never>
        Returns: { user_id: string; email: string; display_name: string | null; role: string; created_at: string }[]
      }
      practice_set_role: {
        Args: { p_user: string; p_role: string }
        Returns: undefined
      }
      practice_remove_member: {
        Args: { p_user: string }
        Returns: undefined
      }
      practice_accept_invite: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      staff_practices: {
        Args: { p_status?: string | null }
        Returns: { id: string; name: string; postcode: string | null; city: string | null; country: string; phone: string | null; email: string | null; status: string; package: string; directory_id: string | null; members: number; lead_email: string | null; created_at: string; approved_at: string | null; titles: string[]; titles_verified: boolean }[]
      }
      practice_add_proof: {
        Args: { p_id: string; p_title: string; p_person: string; p_path: string; p_mime: string; p_size: number }
        Returns: string
      }
      practice_remove_proof: {
        Args: { p_id: string }
        Returns: string
      }
      staff_practice_proofs: {
        Args: { p_open?: boolean }
        Returns: { id: string; practice_id: string; practice_name: string; title: string; person_name: string; path: string; mime: string; created_at: string; read_status: string; reading: Json | null; decision: string | null; decision_reason: string | null; decided_at: string | null; file_deleted_at: string | null }[]
      }
      staff_set_titles_verified: {
        Args: { p_id: string; verified: boolean; reason: string }
        Returns: undefined
      }
      staff_set_practice_status: {
        Args: { p_id: string; new_status: string; reason: string }
        Returns: string | null
      }
      staff_stats: {
        Args: Record<PropertyKey, never>
        Returns: { accounts: number; profiles: number; accounts_with_pets: number; pets: number; pets_by_species: Record<string, number>; locked_accounts: number; tickets_open: number; tickets_in_progress: number; tickets_closed: number }
      }
      staff_activity: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      staff_dashboard: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      staff_dashboard_practice: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      staff_team: {
        Args: Record<PropertyKey, never>
        Returns: {
          user_id: string
          email: string
          display_name: string | null
          role: string
          created_at: string
        }[]
      }
      staff_set_role: {
        Args: { target_email: string; new_role: string; reason: string }
        Returns: undefined
      }
      staff_search_accounts: {
        Args: { q: string }
        Returns: { user_id: string; email: string; display_name: string | null; created_at: string; status: string; pets: { name: string; species: string }[] }[]
      }
      staff_set_account_status: {
        Args: { target: string; new_status: string; reason: string }
        Returns: undefined
      }
      accept_pet_invite: { Args: { p_token: string }; Returns: string[] }
      complete_reminder: {
        Args: { p_done_on?: string; p_id: string }
        Returns: {
          created_at: string
          done_at: string | null
          due_on: string
          id: string
          kind: string
          last_done_on: string | null
          note: string | null
          owner_id: string
          pet_id: string
          repeat_days: number | null
          title: string
        }
      }
      count_practices_by_radius: {
        Args: {
          p_lat: number
          p_lon: number
          p_languages?: string[]
          p_features?: string[]
          p_q?: string | null
          p_services?: string[]
          p_species?: string | null
          p_titles?: string[]
        }
        Returns: {
          matches: number
          radius_km: number
          total: number
          with_profile: number
        }[]
      }
      create_pet_invite: {
        Args: { p_name: string; p_pet_ids: string[]; p_role: string }
        Returns: {
          expires_at: string
          id: string
          token: string
        }[]
      }
      geocode_place: {
        Args: { p_country?: string; p_q: string }
        Returns: {
          lat: number
          lon: number
          place: string | null
          postcode: string
        }[]
      }
      invite_preview: { Args: { p_token: string }; Returns: Json }
      register_push: {
        Args: { p_auth: string; p_endpoint: string; p_label?: string | null; p_p256dh: string }
        Returns: string
      }
      search_practices: {
        Args: {
          p_lat: number
          p_limit?: number
          p_lon: number
          p_q?: string | null
          p_radius_km?: number
          p_services?: string[]
          p_species?: string | null
          p_titles?: string[]
          p_languages?: string[]
          p_features?: string[]
        }
        Returns: {
          languages?: string[]
          features?: string[]
          city: string | null
          country: string | null
          distance_km: number
          focus: string[]
          has_profile: boolean
          housenumber: string | null
          id: string
          is_favorite: boolean
          lat: number
          lon: number
          matches: boolean
          name: string
          opening_hours: string | null
          phone: string | null
          postcode: string | null
          registered: boolean
          services: string[]
          species: string[]
          street: string | null
          titles: string[]
          titles_verified: boolean
          website: string | null
        }[]
      }
      sitter_view: { Args: { p_token: string }; Returns: Json }
      vapid_public_key: { Args: never; Returns: string | null }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
