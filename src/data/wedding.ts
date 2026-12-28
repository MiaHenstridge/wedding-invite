// All invitation text lives here, in both languages: { vi: '...', en: '...' }.
// Plain text without vi/en shows the same in both.
// This file is published: do not put guest lists or private notes in it.

// Comment out families, schedule, loveStory, dressCode, gifts or thankYou to hide that section.
import type { Wedding } from './types';

export const wedding: Wedding = {
  groom: { shortName: 'Trường Linh', fullName: 'Nguyễn Trường Linh', rank: '', bio: '' },
  bride: { shortName: 'Ngọc Mai', fullName: 'Nông Ngọc Mai', rank: '', bio: '' },

  families: [
    {
      side: { vi: 'Nhà trai', en: "Groom's family" },
      father: { vi: 'Ông [Tên Bố]', en: 'Mr [Tên Bố]' },
      mother: { vi: 'Bà Đỗ Thị Trâm', en: 'Mrs Đỗ Thị Trâm' },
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
      title: { vi: 'Tiệc cưới', en: 'The wedding' },
      start: '2027-03-12T11:00:00+07:00',
      lunarDate: { vi: 'Ngày mùng 5 tháng 2 năm Đinh Mùi', en: '5th day of the 2nd lunar month, Year of the Goat' },
      venue: { vi: 'Khách sạn Sheraton Hà Nội, sảnh Sông Hồng', en: 'Sheraton Hanoi Hotel, Sông Hồng Ballroom' },
      address: { vi: 'K5 Nghi Tàm, 11 Xuân Diệu, phường Tây Hồ, Hà Nội', en: 'K5 Nghi Tàm, 11 Xuân Diệu, Tây Hồ Ward, Hanoi' },
      mapQuery: 'Sheraton Hanoi Hotel',
    },
    // {
    //   title: 'Tiệc cưới',
    //   start: '2027-12-31T18:00:00+07:00',
    //   lunarDate: '',
    //   venue: 'Tên nhà hàng',
    //   address: 'Số nhà, Đường, Phường, Thành phố',
    //   mapQuery: 'Hồ Hoàn Kiếm, Hà Nội',
    // },
  ],
  mainEventIndex: 0, // used by the cover, calendar and countdown

  schedule: [
    { time: '11:00', label: { vi: 'Đón khách, chụp ảnh lưu niệm', en: 'Welcome and photos' } },
    { time: '11:30', label: { vi: 'Làm lễ và trao nhẫn', en: 'Ceremony and exchange of rings' } },
    { time: '12:00', label: { vi: 'Khai tiệc', en: 'The banquet begins' } },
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

  thankYou: { vi: 'Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!', en: 'Your presence is a great honour to our family!' },
};

// Section titles and other fixed text. \n starts a new line.
export const labels = {
  linkPreview: { vi: 'Trân trọng kính mời', en: 'You are invited' }, // in Zalo / Messenger, before the date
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
  countdown: { vi: 'Cùng đếm ngược đến ngày chung đôi', en: 'Counting down to our big day' },
  countdownUnits: { vi: ['ngày', 'giờ', 'phút', 'giây'], en: ['days', 'hours', 'minutes', 'seconds'] },
  countdownDone: { vi: 'Ngày vui đã đến!', en: 'The big day is here!' },
  scheduleTitle: { vi: 'Lịch trình\nngày cưới', en: 'Wedding day\nschedule' },
  dressCodeTitle: 'Dress code',
  loveStoryTitle: { vi: 'Chuyện tình yêu', en: 'Our love story' },
  galleryTitle: { vi: 'Album ảnh', en: 'Photo album' },
  photo: { vi: 'Ảnh cưới', en: 'Wedding photo' }, // read aloud by screen readers
  previousPhoto: { vi: 'Ảnh trước', en: 'Previous photo' },
  nextPhoto: { vi: 'Ảnh sau', en: 'Next photo' },
  giftsTitle: { vi: 'Hộp mừng cưới', en: 'Wedding gifts' },
  giftsOpen: { vi: 'Nhấn để mở', en: 'Tap to open' },
  thankYouTitle: 'Thank you',
};
