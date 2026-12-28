// All invitation text lives here, in both languages: { vi: '...', en: '...' }.
// Plain text without vi/en shows the same in both.
// This file is published: do not put guest lists or private notes in it.

// Comment out families, schedule, loveStory, dressCode, gifts, rsvp, guestbook, music or thankYou to hide that section.
import type { Wedding } from './types';

export const wedding: Wedding = {
  groom: { shortName: 'Trường Linh', fullName: 'Nguyễn Trường Linh', rank: '', bio: '' },
  bride: { shortName: 'Ngọc Mai', fullName: 'Nông Ngọc Mai', rank: '', bio: '' },

  families: [
    {
      side: { vi: 'Nhà trai', en: "Groom's family" },
      father: { vi: 'Ông Nguyễn Tài Tiến', en: 'Mr Nguyễn Tài Tiến' },
      mother: { vi: 'Bà Đỗ Thị Bích Trâm', en: 'Mrs Đỗ Thị Bích Trâm' },
      address: { vi: 'Ngọc Hà, Hà Nội', en: 'Ngọc Hà, Hanoi' },
    },
    {
      side: { vi: 'Nhà gái', en: "Bride's family" },
      father: { vi: 'Ông Nông Thái Hoàn', en: 'Mr Nông Thái Hoàn' },
      mother: { vi: 'Bà Trương Thị Phương Lan', en: 'Mrs Trương Thị Phương Lan' },
      address: { vi: 'Xuân Đỉnh, Hà Nội', en: 'Xuân Đỉnh, Hanoi' },
    },
  ],

  // `start` includes the Vietnam UTC offset, so the countdown is right for guests abroad.
  // `lunarDate` is typed by hand: check it against a lunar calendar.
  events: [
    {
      title: { vi: 'Tiệc cưới', en: 'Our wedding ceremony' },
      start: '2027-03-12T11:00:00+07:00',
      end: '2027-03-12T14:00:00+07:00', // used by the Google Calendar link
      lunarDate: { vi: 'Ngày mùng 5 tháng 2 năm Đinh Mùi', en: '' },
      venue: { vi: 'Khách sạn Sheraton Hà Nội\nsảnh Sông Hồng', en: 'Sheraton Hanoi Hotel\nSông Hồng Ballroom' }, // \n starts a new line
      address: { vi: 'K5 Nghi Tàm, 11 Xuân Diệu, phường Tây Hồ, Hà Nội', en: 'K5 Nghi Tàm, 11 Xuân Diệu, Tây Hồ Ward, Hanoi' },
      mapQuery: 'Sheraton Hanoi Hotel',
    },
    // {
    //   title: 'Tiệc cưới',
    //   start: '2027-12-31T18:00:00+07:00',
    //   end: '2027-12-31T21:00:00+07:00',
    //   lunarDate: '',
    //   venue: 'Tên nhà hàng',
    //   address: 'Số nhà, Đường, Phường, Thành phố',
    //   mapQuery: 'Hồ Hoàn Kiếm, Hà Nội',
    // },
  ],
  mainEventIndex: 0, // used by the cover, calendar and countdown

  schedule: [
    { time: '11:00', label: { vi: 'Đón khách, chụp ảnh lưu niệm', en: 'Reception' } },
    { time: '11:30', label: { vi: 'Làm lễ và trao nhẫn', en: 'Ceremony and exchange of rings' } },
    { time: '12:00', label: { vi: 'Khai tiệc', en: 'Banquet commencement' } },
    { time: '14:00', label: { vi: 'Chia tay, hẹn ngày gặp lại', en: 'Farewell, until we meet again' } },
  ],

  // loveStory: [
  //   { date: 'Tháng/Năm', title: 'Lần đầu gặp gỡ', text: 'Kể câu chuyện của hai bạn ở đây.' },
  //   { date: 'Tháng/Năm', title: 'Lời cầu hôn', text: 'Kể câu chuyện của hai bạn ở đây.' },
  // ],

  // dressCode: ['#4a0f17', '#8c3a3f', '#c8a24a', '#e8e0d0'],

  // Bank details become public once deployed.
  // gifts: [
  //   { side: 'Nhà trai', bank: 'Ngân hàng', accountName: 'TEN CHU TAI KHOAN', accountNumber: '0000000000' },
  //   { side: 'Nhà gái', bank: 'Ngân hàng', accountName: 'TEN CHU TAI KHOAN', accountNumber: '0000000000' },
  // ],

  // Google Sheet script that receives replies: see backend/README.md.
  // While this is empty, the form only shows in `npm run dev`.
  rsvp: { endpoint: 'https://script.google.com/macros/s/AKfycbwM_LqpGwhA29EbqgbqbxuHe47zrG93lh_ZBRILNjw-KUDWw_Mx41ae4TiTlt7cgUDFGA/exec' },

  guestbook: true, // messages go to the same Google Sheet, so this needs rsvp.endpoint

  music: 'half-as-good-as-you-tom-odell-ft-alice-merton.m4a', // a file in public/audio/

  thankYou: { vi: 'Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!', en: 'Your presence is a great honour to our family!' },
};

// Section titles and other fixed text. \n starts a new line.
export const labels = {
  linkPreview: { vi: 'Trân trọng kính mời', en: 'You are cordially invited' }, // in Zalo / Messenger, before the date
  envelopeTo: { vi: 'Kính mời', en: 'To' }, // opening screen, above the guest's name
  envelopeOpen: { vi: 'Mở thiệp', en: 'Open invitation' },
  coverTitle: 'Save our date',
  announcement: {
    vi: 'TRÂN TRỌNG BÁO TIN\nLỄ THÀNH HÔN CỦA CON CHÚNG TÔI',
    en: 'WE JOYFULLY ANNOUNCE\nTHE WEDDING OF OUR CHILDREN',
  },
  invite: { vi: 'Kính mời', en: 'We invite' },
  guest: { vi: 'Quý khách', en: 'Our honoured guest' }, // when the link has no name
  attend: { vi: 'đến tham dự', en: 'to attend' },
  venue: { vi: 'Địa điểm', en: 'Venue' },
  address: { vi: 'Địa chỉ', en: 'Address' },
  directions: { vi: 'Chỉ đường', en: 'Directions' },
  weekdays: {
    vi: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  addToCalendar: { vi: 'Thêm vào Google Calendar', en: 'Add to Google Calendar' },
  countdown: { vi: 'Cùng đếm ngược đến ngày chung đôi', en: 'Counting down to our big day' },
  countdownUnits: { vi: ['ngày', 'giờ', 'phút', 'giây'], en: ['days', 'hours', 'minutes', 'seconds'] },
  countdownDone: { vi: 'Ngày vui đã đến!', en: 'The big day is here!' },
  scheduleTitle: { vi: 'Lịch trình', en: 'Timeline' },
  dressCodeTitle: 'Dress code',
  loveStoryTitle: { vi: 'Chuyện tình yêu', en: 'Our love story' },
  galleryTitle: { vi: 'Album ảnh', en: 'Photo album' },
  photo: { vi: 'Ảnh cưới', en: 'Wedding photo' }, // read aloud by screen readers
  previousPhoto: { vi: 'Ảnh trước', en: 'Previous photo' },
  nextPhoto: { vi: 'Ảnh sau', en: 'Next photo' },
  giftsTitle: { vi: 'Hộp mừng cưới', en: 'Wedding gifts' },
  giftsOpen: { vi: 'Nhấn để mở', en: 'Tap to open' },
  rsvpButton: { vi: 'Xác nhận tham dự', en: 'RSVP' }, // opens the form
  rsvpClose: { vi: 'Đóng', en: 'Close' }, // read aloud by screen readers
  rsvpTitle: { vi: 'Xác nhận tham dự', en: 'RSVP' },
  rsvpName: { vi: 'Họ và tên', en: 'Your name' },
  rsvpAttending: { vi: 'Quý khách sẽ đến tham dự chứ?', en: 'Will you attend?' },
  rsvpYes: { vi: 'Sẽ tham dự', en: 'Yes, I will' },
  rsvpNo: { vi: 'Không thể tham dự', en: 'Sorry, I cannot' },
  rsvpPeople: { vi: 'Số người tham dự (gồm cả quý khách)', en: 'Number of people (including you)' },
  rsvpSend: { vi: 'Gửi xác nhận', en: 'Send reply' },
  rsvpSending: { vi: 'Đang gửi…', en: 'Sending…' },
  rsvpDone: { vi: 'Cảm ơn quý khách đã phản hồi!', en: 'Thank you for your reply!' },
  rsvpChange: { vi: 'Thay đổi câu trả lời', en: 'Change my reply' },
  rsvpError: { vi: 'Chưa gửi được. Quý khách vui lòng thử lại.', en: 'Your reply was not sent. Please try again.' },
  musicOn: { vi: 'Bật nhạc', en: 'Play music' }, // read aloud by screen readers
  musicOff: { vi: 'Tắt nhạc', en: 'Mute music' },
  guestbookTitle: { vi: 'Sổ lưu bút', en: 'Guestbook' },
  guestbookIntro: {
    vi: 'Gửi lời chúc đến cô dâu chú rể.',
    en: 'Leave a message for the couple.',
  },
  guestbookName: { vi: 'Họ và tên', en: 'Your name' },
  guestbookMessage: { vi: 'Lời chúc', en: 'Your message' },
  guestbookSend: { vi: 'Gửi lời chúc', en: 'Send message' },
  guestbookSending: { vi: 'Đang gửi…', en: 'Sending…' },
  guestbookDone: { vi: 'Cảm ơn lời chúc của quý khách!', en: 'Thank you for your message!' },
  guestbookError: { vi: 'Chưa gửi được. Quý khách vui lòng thử lại.', en: 'Your message was not sent. Please try again.' },
  thankYouTitle: 'Thank you',
};
