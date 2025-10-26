export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string
          name: string
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          created_at?: string
        }
      }
      themes: {
        Row: {
          id: string
          name: string
          description: string | null
          category_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          category_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          category_id?: string | null
          created_at?: string
        }
      }
      formations: {
        Row: {
          id: string
          title: string
          description: string | null
          image_url: string | null
          duration: number
          level: string
          price: number
          category_id: string | null
          theme_id: string | null
          status: string
          type: string
          scheduled_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          image_url?: string | null
          duration?: number
          level?: string
          price?: number
          category_id?: string | null
          theme_id?: string | null
          status?: string
          type?: string
          scheduled_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          image_url?: string | null
          duration?: number
          level?: string
          price?: number
          category_id?: string | null
          theme_id?: string | null
          status?: string
          type?: string
          scheduled_date?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          created_at?: string
        }
      }
      user_formations: {
        Row: {
          id: string
          user_id: string
          formation_id: string
          enrolled_at: string
          completed: boolean
        }
        Insert: {
          id?: string
          user_id: string
          formation_id: string
          enrolled_at?: string
          completed?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          formation_id?: string
          enrolled_at?: string
          completed?: boolean
        }
      }
    }
  }
}
