export type Profile = {
  id: string;
  full_name: string | null;
  title: string | null;
  company: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  linkedin: string | null;
  twitter: string | null;
  qr_slug: string;
  consented_at: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Connection = {
  id: string;
  owner_id: string;
  contact_id: string;
  met_at: string | null;
  note: string | null;
  created_at: string;
};

export type ConnectionWithProfile = Connection & {
  contact: Profile;
};

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Profile> & { id: string };
        Update: Partial<Profile>;
        Relationships: [];
      };
      connections: {
        Row: Connection;
        Insert: Partial<Connection> & { owner_id: string; contact_id: string };
        Update: Partial<Connection>;
        Relationships: [
          {
            foreignKeyName: "connections_contact_id_fkey";
            columns: ["contact_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
