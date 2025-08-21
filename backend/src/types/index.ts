export interface Stand {
  id: number;
  name: string;
  status: 'свободен' | 'занят';
  occupiedBy: string | null;
  occupiedAt: Date | null;
  purpose: string | null;
}

export interface ActivityLog {
  id: string;
  message: string;
  type: 'occupation' | 'free';
  timestamp: Date;
  standId: number;
  userId: string | null;
}

export interface OccupyStandRequest {
  userName: string;
  purpose?: string;
}

export interface FreeStandRequest {
  userName?: string;
}
