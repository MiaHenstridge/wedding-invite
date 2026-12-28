export interface Person { shortName: string; fullName: string; rank: string; bio: string }
export interface Family { side: string; father: string; mother: string; address: string }
export interface WeddingEvent {
  title: string; start: string; lunarDate: string;
  venue: string; address: string; mapQuery: string;
}

export type ScheduleIcon = 'camera' | 'rings' | 'dining' | 'heart';

export interface Wedding {
  groom: Person;
  bride: Person;
  events: WeddingEvent[]; // at least one is required
  mainEventIndex: number;

  // Optional: leave out (or comment out) any of these and its section disappears.
  families?: Family[];
  schedule?: { time: string; label: string; icon?: ScheduleIcon }[];
  loveStory?: { date: string; title: string; text: string }[];
  dressCode?: string[];
  gifts?: { side: string; bank: string; accountName: string; accountNumber: string }[];
  thankYou?: string;
}
