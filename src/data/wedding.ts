// All invitation content lives here. Everything below is placeholder text.
// This file is published: do not put guest lists or private notes in it.

// Comment out families, schedule, loveStory, dressCode, gifts or thankYou to hide that section.
import type { Wedding } from './types';

export const wedding: Wedding = {
  groom: { shortName: 'Trường Linh', fullName: 'Nguyễn Trường Linh', rank: 'Út nam', bio: '' },
  bride: { shortName: 'Ngọc Mai', fullName: 'Nông Ngọc Mai', rank: 'Trưởng nữ', bio: '' },

  families: [
    { side: 'Nhà trai', father: 'Ông [Tên Bố]', mother: 'Bà Đỗ Thị Trâm', address: 'Phường Ngọc Hà, Thành phố Hà Nội' },
    { side: 'Nhà gái', father: 'Ông Nông Thái Hoàn', mother: 'Bà Trương Thị Phương Lan', address: 'Phường Xuân Đỉnh, Thành phố Hà Nội' },
  ],

  // `start` includes the Vietnam UTC offset, so the countdown is right for guests abroad.
  // `lunarDate` is typed by hand: check it against a lunar calendar.
  events: [
    {
      title: 'Tiệc cưới',
      start: '2027-03-12T11:00:00+07:00',
      lunarDate: 'Ngày mùng 5 tháng 2 năm Đinh Mùi',
      venue: 'Khách sạn Sheraton Hà Nội, sảnh Sông Hồng',
      address: 'K5 Nghi Tàm, 11 Xuân Diệu, phường Tây Hồ, Hà Nội',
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

  // icon: camera, rings, dining or heart (optional)
  schedule: [
    { time: '11:00', label: 'Đón khách, chụp ảnh lưu niệm', icon: 'camera' },
    { time: '11:30', label: 'Làm lễ và trao nhẫn', icon: 'rings' },
    { time: '12:00', label: 'Khai tiệc', icon: 'dining' },
    { time: '14:00', label: 'Chia tay, hẹn ngày gặp lại', icon: 'heart' },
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

  thankYou: 'Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!',
};

// Falls back to the first event if the index points at one that was removed.
export const mainEvent = wedding.events[wedding.mainEventIndex] ?? wedding.events[0];

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date(iso));
}

export function formatTime(iso: string) {
  return new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date(iso));
}
