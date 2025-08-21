import { v4 as uuidv4 } from 'uuid'
import { ActivityLog, FreeStandRequest, OccupyStandRequest, Stand } from '../types'

export class StandsManager {
  private stands: Stand[];
  private activityLog: ActivityLog[];

  constructor() {
    this.stands = this.initializeStands();
    this.activityLog = [];
  }

  private initializeStands(): Stand[] {
    return Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      name: `Стенд ${i + 1}`,
      status: 'свободен',
      occupiedBy: null,
      occupiedAt: null,
      purpose: null,
    }));
  }

  getAllStands(): Stand[] {
    return this.stands;
  }

  getStandById(id: number): Stand | undefined {
    return this.stands.find(stand => stand.id === id);
  }

  occupyStand(standId: number, request: OccupyStandRequest): { success: boolean; stand?: Stand; error?: string } {
    const stand = this.getStandById(standId);
    
    if (!stand) {
      return { success: false, error: 'Стенд не найден' };
    }

    if (stand.status === 'занят') {
      return { success: false, error: 'Стенд уже занят' };
    }

    stand.status = 'занят';
    stand.occupiedBy = request.userName;
    stand.occupiedAt = new Date();
    stand.purpose = request.purpose || null;

    this.addToActivityLog({
      message: `${request.userName} занял(а) ${stand.name}`,
      type: 'occupation',
      standId: stand.id,
      userId: request.userName
    });

    return { success: true, stand };
  }

  freeStand(standId: number, request?: FreeStandRequest): { success: boolean; stand?: Stand; error?: string } {
    const stand = this.getStandById(standId);
    
    if (!stand) {
      return { success: false, error: 'Стенд не найден' };
    }

    if (stand.status === 'свободен') {
      return { success: false, error: 'Стенд уже свободен' };
    }

    const userName = stand.occupiedBy;

    stand.status = 'свободен';
    stand.occupiedBy = null;
    stand.occupiedAt = null;
    stand.purpose = null;

    this.addToActivityLog({
      message: `${userName} освободил(а) ${stand.name}`,
      type: 'free',
      standId: stand.id,
      userId: userName
    });

    return { success: true, stand };
  }

  getActivityLog(limit?: number): ActivityLog[] {
    let logs = this.activityLog;
    
    if (limit) {
      logs = logs.slice(0, limit);
    }

    return logs;
  }

  private addToActivityLog(log: Omit<ActivityLog, 'id' | 'timestamp'>): void {
    const newLog: ActivityLog = {
      id: uuidv4(),
      ...log,
      timestamp: new Date()
    };

    this.activityLog.unshift(newLog);
  }

  getStatistics(): {
    totalStands: number;
    freeStands: number;
    occupiedStands: number;
    uniqueUsers: number;
  } {
    const freeStands = this.stands.filter(s => s.status === 'свободен').length;
    const occupiedStands = this.stands.filter(s => s.status === 'занят').length;
    const uniqueUsers = new Set(this.stands.filter(s => s.occupiedBy).map(s => s.occupiedBy)).size;

    return {
      totalStands: this.stands.length,
      freeStands,
      occupiedStands,
      uniqueUsers
    };
  }
}
