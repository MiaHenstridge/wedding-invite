// Text in both languages, or plain text that is the same in both.
export type Text = string | { vi: string; en: string };

export interface Person { shortName: string; fullName: string; rank: Text; bio: Text }
export interface Family { side: Text; father: Text; mother: Text; address: Text }
export interface WeddingEvent {
  title: Text; start: string; end: string; lunarDate: Text;
  venue: Text; address: Text; mapQuery: string;
}

export interface Wedding {
  groom: Person;
  bride: Person;
  events: WeddingEvent[]; // at least one is required
  mainEventIndex: number;

  // Optional: leave out (or comment out) any of these and its section disappears.
  families?: Family[];
  schedule?: { time: string; label: Text }[];
  loveStory?: { date: Text; title: Text; text: Text }[];
  dressCode?: string[];
  gifts?: { side: Text; bank: Text; accountName: string; accountNumber: string }[];
  rsvp?: { endpoint: string };
  guestbook?: boolean;
  music?: string;
  thankYou?: Text;
}
