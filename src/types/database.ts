export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  __InternalSupabase: {
    PostgrestVersion: '12'
  }
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          full_name: string | null
          avatar_url: string | null
          bio: string | null
          location: string | null
          is_founding_seller: boolean
          is_vip_seller: boolean
          total_sales_count: number
          average_rating: number
          stripe_account_id: string | null
          stripe_onboarding_complete: boolean
          stripe_charges_enabled: boolean
          stripe_payouts_enabled: boolean
          welcome_email_sent_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username: string
          full_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          location?: string | null
          is_founding_seller?: boolean
          is_vip_seller?: boolean
          total_sales_count?: number
          average_rating?: number
          stripe_account_id?: string | null
          stripe_onboarding_complete?: boolean
          stripe_charges_enabled?: boolean
          stripe_payouts_enabled?: boolean
          welcome_email_sent_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          username?: string
          full_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          location?: string | null
          is_founding_seller?: boolean
          is_vip_seller?: boolean
          total_sales_count?: number
          average_rating?: number
          stripe_account_id?: string | null
          stripe_onboarding_complete?: boolean
          stripe_charges_enabled?: boolean
          stripe_payouts_enabled?: boolean
          welcome_email_sent_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      listings: {
        Row: {
          id: string
          seller_id: string
          title: string
          description: string | null
          category: string
          occasion: string | null
          condition: string
          colour: string | null
          designer_brand: string | null
          size_label: string | null
          bust_cm: number | null
          waist_cm: number | null
          hips_cm: number | null
          length_cm: number | null
          price: number
          original_price: number | null
          postage_price: number
          free_postage: boolean
          images: string[]
          primary_image_index: number
          is_vip_verified: boolean
          is_active: boolean
          is_sold: boolean
          views_count: number
          saves_count: number
          location: string | null
          ships_from: string | null
          ships_to: string[]
          tags: string[]
          tryon_status: 'pending' | 'processing' | 'completed' | 'failed' | null
          tryon_image_url: string | null
          tryon_task_id: string | null
          tryon_error: string | null
          tryon_cost_pence: number | null
          proof_image_url: string | null
          active_boost_type: 'featured' | 'spotlight' | null
          active_boost_expires_at: string | null
          blouse_bust_cm: number | null
          blouse_waist_cm: number | null
          blouse_length_cm: number | null
          shoulder_cm: number | null
          sleeve_length_cm: number | null
          blouse_margin_cm: number | null
          skirt_waist_cm: number | null
          skirt_length_cm: number | null
          skirt_flare_cm: number | null
          skirt_margin_cm: number | null
          saree_length_cm: number | null
          saree_width_cm: number | null
          fall_pico_attached: boolean
          blouse_included: boolean
          kameez_bust_cm: number | null
          kameez_waist_cm: number | null
          kameez_hip_cm: number | null
          kameez_length_cm: number | null
          kameez_margin_cm: number | null
          salwar_waist_cm: number | null
          salwar_length_cm: number | null
          anarkali_bust_cm: number | null
          anarkali_waist_cm: number | null
          anarkali_full_length_cm: number | null
          anarkali_flare_cm: number | null
          anarkali_margin_cm: number | null
          sherwani_chest_cm: number | null
          sherwani_full_length_cm: number | null
          sherwani_margin_cm: number | null
          trouser_waist_cm: number | null
          trouser_length_cm: number | null
          dupatta_included: boolean
          dupatta_length_cm: number | null
          dupatta_width_cm: number | null
          margin_cm: number | null
          stitching_status: 'stitched' | 'semi_stitched' | 'unstitched' | null
          waist_type: 'elastic' | 'drawstring' | 'fixed' | 'zip' | null
          height_min_cm: number | null
          height_max_cm: number | null
          alteration_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          seller_id: string
          title: string
          description?: string | null
          category: string
          occasion?: string | null
          condition: string
          colour?: string | null
          designer_brand?: string | null
          size_label?: string | null
          bust_cm?: number | null
          waist_cm?: number | null
          hips_cm?: number | null
          length_cm?: number | null
          price: number
          original_price?: number | null
          postage_price?: number
          free_postage?: boolean
          images?: string[]
          primary_image_index?: number
          is_vip_verified?: boolean
          is_active?: boolean
          is_sold?: boolean
          views_count?: number
          saves_count?: number
          location?: string | null
          ships_from?: string | null
          ships_to?: string[]
          tags?: string[]
          active_boost_type?: 'featured' | 'spotlight' | null
          active_boost_expires_at?: string | null
          proof_image_url?: string | null
          blouse_bust_cm?: number | null
          blouse_waist_cm?: number | null
          blouse_length_cm?: number | null
          shoulder_cm?: number | null
          sleeve_length_cm?: number | null
          blouse_margin_cm?: number | null
          skirt_waist_cm?: number | null
          skirt_length_cm?: number | null
          skirt_flare_cm?: number | null
          skirt_margin_cm?: number | null
          saree_length_cm?: number | null
          saree_width_cm?: number | null
          fall_pico_attached?: boolean
          blouse_included?: boolean
          kameez_bust_cm?: number | null
          kameez_waist_cm?: number | null
          kameez_hip_cm?: number | null
          kameez_length_cm?: number | null
          kameez_margin_cm?: number | null
          salwar_waist_cm?: number | null
          salwar_length_cm?: number | null
          anarkali_bust_cm?: number | null
          anarkali_waist_cm?: number | null
          anarkali_full_length_cm?: number | null
          anarkali_flare_cm?: number | null
          anarkali_margin_cm?: number | null
          sherwani_chest_cm?: number | null
          sherwani_full_length_cm?: number | null
          sherwani_margin_cm?: number | null
          trouser_waist_cm?: number | null
          trouser_length_cm?: number | null
          dupatta_included?: boolean
          dupatta_length_cm?: number | null
          dupatta_width_cm?: number | null
          margin_cm?: number | null
          stitching_status?: 'stitched' | 'semi_stitched' | 'unstitched' | null
          waist_type?: 'elastic' | 'drawstring' | 'fixed' | 'zip' | null
          height_min_cm?: number | null
          height_max_cm?: number | null
          alteration_notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          description?: string | null
          category?: string
          occasion?: string | null
          condition?: string
          colour?: string | null
          designer_brand?: string | null
          size_label?: string | null
          bust_cm?: number | null
          waist_cm?: number | null
          hips_cm?: number | null
          length_cm?: number | null
          price?: number
          original_price?: number | null
          postage_price?: number
          free_postage?: boolean
          images?: string[]
          primary_image_index?: number
          is_vip_verified?: boolean
          is_active?: boolean
          is_sold?: boolean
          location?: string | null
          ships_from?: string | null
          ships_to?: string[]
          tags?: string[]
          active_boost_type?: 'featured' | 'spotlight' | null
          active_boost_expires_at?: string | null
          proof_image_url?: string | null
          blouse_bust_cm?: number | null
          blouse_waist_cm?: number | null
          blouse_length_cm?: number | null
          shoulder_cm?: number | null
          sleeve_length_cm?: number | null
          blouse_margin_cm?: number | null
          skirt_waist_cm?: number | null
          skirt_length_cm?: number | null
          skirt_flare_cm?: number | null
          skirt_margin_cm?: number | null
          saree_length_cm?: number | null
          saree_width_cm?: number | null
          fall_pico_attached?: boolean
          blouse_included?: boolean
          kameez_bust_cm?: number | null
          kameez_waist_cm?: number | null
          kameez_hip_cm?: number | null
          kameez_length_cm?: number | null
          kameez_margin_cm?: number | null
          salwar_waist_cm?: number | null
          salwar_length_cm?: number | null
          anarkali_bust_cm?: number | null
          anarkali_waist_cm?: number | null
          anarkali_full_length_cm?: number | null
          anarkali_flare_cm?: number | null
          anarkali_margin_cm?: number | null
          sherwani_chest_cm?: number | null
          sherwani_full_length_cm?: number | null
          sherwani_margin_cm?: number | null
          trouser_waist_cm?: number | null
          trouser_length_cm?: number | null
          dupatta_included?: boolean
          dupatta_length_cm?: number | null
          dupatta_width_cm?: number | null
          margin_cm?: number | null
          stitching_status?: 'stitched' | 'semi_stitched' | 'unstitched' | null
          waist_type?: 'elastic' | 'drawstring' | 'fixed' | 'zip' | null
          height_min_cm?: number | null
          height_max_cm?: number | null
          alteration_notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          id: string
          listing_id: string | null
          buyer_id: string
          seller_id: string
          amount: number
          buyer_protection_fee_pence: number | null
          postage_cost_pence: number | null
          platform_fee_amount: number | null
          seller_payout_amount: number | null
          seller_payout_pence: number | null
          status: string
          stripe_payment_intent_id: string | null
          stripe_charge_id: string | null
          stripe_transfer_id: string | null
          shipping_address: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          listing_id?: string | null
          buyer_id: string
          seller_id: string
          amount: number
          buyer_protection_fee_pence?: number | null
          postage_cost_pence?: number | null
          platform_fee_amount?: number | null
          seller_payout_amount?: number | null
          seller_payout_pence?: number | null
          status?: string
          stripe_payment_intent_id?: string | null
          shipping_address?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          status?: string
          buyer_protection_fee_pence?: number | null
          postage_cost_pence?: number | null
          platform_fee_amount?: number | null
          seller_payout_amount?: number | null
          seller_payout_pence?: number | null
          stripe_payment_intent_id?: string | null
          stripe_charge_id?: string | null
          stripe_transfer_id?: string | null
          shipping_address?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          id: string
          listing_id: string | null
          sender_id: string
          recipient_id: string
          body: string
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          listing_id?: string | null
          sender_id: string
          recipient_id: string
          body: string
          is_read?: boolean
          created_at?: string
        }
        Update: {
          is_read?: boolean
        }
        Relationships: []
      }
      reviews: {
        Row: {
          id: string
          order_id: string
          reviewer_id: string
          seller_id: string
          rating: number
          body: string | null
          seller_response: string | null
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          reviewer_id: string
          seller_id: string
          rating: number
          body?: string | null
          created_at?: string
        }
        Update: {
          body?: string | null
          seller_response?: string | null
        }
        Relationships: []
      }
      saved_listings: {
        Row: {
          id: string
          user_id: string
          listing_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          listing_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          listing_id?: string
        }
        Relationships: []
      }
      waitlist: {
        Row: {
          id: string
          email: string
          name: string | null
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          name?: string | null
          created_at?: string
        }
        Update: {
          email?: string
          name?: string | null
        }
        Relationships: []
      }
      vip_submissions: {
        Row: {
          id: string
          user_id: string | null
          email: string
          full_name: string
          item_type: string
          designer_brand: string | null
          description: string | null
          estimated_value: number | null
          photo_urls: string[] | null
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          email: string
          full_name: string
          item_type: string
          designer_brand?: string | null
          description?: string | null
          estimated_value?: number | null
          photo_urls?: string[] | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      virtual_models: {
        Row: {
          id: string
          name: string
          height: string
          size_range: string
          reference_image_url: string | null
          display_order: number
          is_default: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          height: string
          size_range: string
          reference_image_url?: string | null
          display_order?: number
          is_default?: boolean
          created_at?: string
        }
        Update: {
          name?: string
          height?: string
          size_range?: string
          reference_image_url?: string | null
          display_order?: number
          is_default?: boolean
        }
        Relationships: []
      }
      listing_tryons: {
        Row: {
          id: string
          listing_id: string
          model_id: string
          tryon_image_url: string
          created_at: string
        }
        Insert: {
          id?: string
          listing_id: string
          model_id: string
          tryon_image_url: string
          created_at?: string
        }
        Update: {
          tryon_image_url?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          id: string
          name: string
          email: string
          subject: string
          message: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          subject: string
          message: string
          created_at?: string
        }
        Update: {
          name?: string
          email?: string
          subject?: string
          message?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      increment_listing_views: {
        Args: { p_listing_id: string }
        Returns: void
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Convenience aliases
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']

export type Profile = Tables<'profiles'>
export type Listing = Tables<'listings'>
export type Order = Tables<'orders'>
export type Message = Tables<'messages'>
export type Review = Tables<'reviews'>
export type SavedListing = Tables<'saved_listings'>
export type WaitlistEntry = Tables<'waitlist'>
export type VipSubmission = Tables<'vip_submissions'>

export type VirtualModel = Tables<'virtual_models'>
export type ListingTryon = Tables<'listing_tryons'>

// Listing with seller profile joined
export type ListingWithSeller = Listing & {
  profiles: Profile | null
}
