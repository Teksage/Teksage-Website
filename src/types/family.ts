export type FamilyMember = {
  id: number;
  customer_id: number | null;
  first_name: string;
  last_name: string;
  display_name: string;
  relationship: string;
  preferred_location: string;
  date_of_birth: string | null;
  time_of_birth: string | null;
  place_of_birth: string | null;
  rashi?: string | null;
  nakshatra?: string | null;
  is_family_member?: boolean;
  family_status?: string | null;
  birth_edit_count?: number;
  pending_answers_count?: number;
};

export type FamilyMemberInput = {
  first_name: string;
  last_name: string;
  date_of_birth: string;
  time_of_birth: string;
  place_of_birth: string;
  preferred_location: string;
  relationship: string;
};
