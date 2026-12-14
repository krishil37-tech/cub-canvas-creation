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
      achievements: {
        Row: {
          created_at: string
          description: string
          icon: string
          id: string
          is_visible: boolean
          sort_order: number
          title: string
          year: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          icon?: string
          id?: string
          is_visible?: boolean
          sort_order?: number
          title: string
          year?: string
        }
        Update: {
          created_at?: string
          description?: string
          icon?: string
          id?: string
          is_visible?: boolean
          sort_order?: number
          title?: string
          year?: string
        }
        Relationships: []
      }
      admissions: {
        Row: {
          child_name: string
          created_at: string
          date_of_birth: string | null
          email: string
          id: string
          notes: string | null
          parent_name: string
          phone: string
          program: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          child_name: string
          created_at?: string
          date_of_birth?: string | null
          email: string
          id?: string
          notes?: string | null
          parent_name: string
          phone: string
          program: string
          status?: string
          updated_at?: string
        }
        Update: {
          child_name?: string
          created_at?: string
          date_of_birth?: string | null
          email?: string
          id?: string
          notes?: string | null
          parent_name?: string
          phone?: string
          program?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      blogs: {
        Row: {
          created_at: string
          description: string
          id: string
          image_path: string | null
          is_visible: boolean
          link: string
          sort_order: number
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          image_path?: string | null
          is_visible?: boolean
          link?: string
          sort_order?: number
          title: string
          type?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          image_path?: string | null
          is_visible?: boolean
          link?: string
          sort_order?: number
          title?: string
          type?: string
        }
        Relationships: []
      }
      chatbot_engagements: {
        Row: {
          created_at: string
          event_type: string
          id: string
          page_path: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type?: string
          id?: string
          page_path?: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          page_path?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      educators: {
        Row: {
          created_at: string
          description: string
          id: string
          is_visible: boolean
          name: string
          photo_path: string | null
          sort_order: number
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          is_visible?: boolean
          name: string
          photo_path?: string | null
          sort_order?: number
          subject?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          is_visible?: boolean
          name?: string
          photo_path?: string | null
          sort_order?: number
          subject?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          created_at: string
          description: string
          event_date: string
          id: string
          image_path: string | null
          is_visible: boolean
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          event_date?: string
          id?: string
          image_path?: string | null
          is_visible?: boolean
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          event_date?: string
          id?: string
          image_path?: string | null
          is_visible?: boolean
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      faq_items: {
        Row: {
          answer: string
          created_at: string
          id: string
          is_visible: boolean
          question: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          id?: string
          is_visible?: boolean
          question: string
          sort_order?: number
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          is_visible?: boolean
          question?: string
          sort_order?: number
        }
        Relationships: []
      }
      gallery_images: {
        Row: {
          created_at: string
          id: string
          image_path: string
          is_visible: boolean
          label: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_path: string
          is_visible?: boolean
          label?: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          image_path?: string
          is_visible?: boolean
          label?: string
          sort_order?: number
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          child_age: string | null
          child_name: string | null
          created_at: string
          email: string
          id: string
          message: string | null
          parent_name: string
          phone: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          child_age?: string | null
          child_name?: string | null
          created_at?: string
          email: string
          id?: string
          message?: string | null
          parent_name: string
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          child_age?: string | null
          child_name?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          parent_name?: string
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      leadership_members: {
        Row: {
          created_at: string
          description: string
          id: string
          is_visible: boolean
          name: string
          photo_path: string | null
          role: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          is_visible?: boolean
          name: string
          photo_path?: string | null
          role?: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          is_visible?: boolean
          name?: string
          photo_path?: string | null
          role?: string
          sort_order?: number
        }
        Relationships: []
      }
      nav_links: {
        Row: {
          created_at: string
          id: string
          is_visible: boolean
          label: string
          sort_order: number
          target: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_visible?: boolean
          label: string
          sort_order?: number
          target?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_visible?: boolean
          label?: string
          sort_order?: number
          target?: string
        }
        Relationships: []
      }
      resources: {
        Row: {
          created_at: string
          description: string
          file_path: string
          id: string
          is_visible: boolean
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          file_path: string
          id?: string
          is_visible?: boolean
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          file_path?: string
          id?: string
          is_visible?: boolean
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          id: string
          key: string
          section: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          section: string
          updated_at?: string
          value: string
        }
        Update: {
          id?: string
          key?: string
          section?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      social_links: {
        Row: {
          created_at: string
          id: string
          is_visible: boolean
          platform: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_visible?: boolean
          platform: string
          sort_order?: number
          url?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_visible?: boolean
          platform?: string
          sort_order?: number
          url?: string
        }
        Relationships: []
      }
      specialties: {
        Row: {
          created_at: string
          description: string
          icon: string
          id: string
          is_visible: boolean
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          icon?: string
          id?: string
          is_visible?: boolean
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          icon?: string
          id?: string
          is_visible?: boolean
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          child_info: string | null
          created_at: string
          id: string
          is_visible: boolean | null
          parent_name: string
          photo_path: string | null
          photo_position: string | null
          quote: string
          rating: number | null
        }
        ComputedFields: never
        Insert: {
          child_info?: string | null
          created_at?: string
          id?: string
          is_visible?: boolean | null
          parent_name: string
          photo_path?: string | null
          photo_position?: string | null
          quote: string
          rating?: number | null
        }
        Update: {
          child_info?: string | null
          created_at?: string
          id?: string
          is_visible?: boolean | null
          parent_name?: string
          photo_path?: string | null
          photo_position?: string | null
          quote?: string
          rating?: number | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
