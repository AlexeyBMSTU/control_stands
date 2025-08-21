declare module '*.css' {
  const classes: { [key: string]: string };
  export = classes;
}

declare module '*.svg' {
  import React from 'react';
  const content: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  export default content;
}

type StandStatus = 'свободен' | 'занят';
type ActivityType = 'occupation' | 'free';

declare interface Stand {
  id: number;
  name: string;
  status: StandStatus;
  occupiedBy: string | null;
  occupiedAt: Date | null;
  purpose: string | null;
}

declare interface ActivityLog {
  id: string;
  message: string;
  type: ActivityType;
  timestamp: Date;
}

declare interface ModalState {
  isOpen: boolean;
  standId: number | null;
  standName: string;
}
