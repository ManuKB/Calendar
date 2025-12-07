// src/data/holidays.ts (or src/data/holidays.js)

export const YEAR_HOLIDAYS_AND_PANCHANGA = [
  // --- JANUARY 2026 ---
  {
    date: '2026-01-01',
    gregorianDay: 1,
    tithi: 'Shukla Dwadashi', // Based on Pausha Shukla Dwadashi
    holiday: 'New Year Day',
    class: 'holiday-red',
    tooltip: 'New Year Day',
  },
  {
    date: '2026-01-03',
    gregorianDay: 3,
    tithi: 'Pausha Purnima',
    holiday: 'Pausha Purnima Vrat',
    class: 'holiday-green',
    tooltip: 'Full Moon Day, Pausha Purnima',
  },
  {
    date: '2026-01-14',
    gregorianDay: 14,
    tithi: 'Krishna Dwadashi', // Shattila Ekadashi tithi
    holiday: 'Makar Sankranti',
    class: 'holiday-red',
    tooltip: 'Makara Sankranti / Uttarayana Punyakala',
  },
  {
    date: '2026-01-23',
    gregorianDay: 23,
    tithi: 'Shukla Panchami',
    holiday: 'Vasant Panchami',
    class: 'holiday-green',
    tooltip: 'Basant Panchmi / Saraswati Puja',
  },
  {
    date: '2026-01-26',
    gregorianDay: 26,
    tithi: 'Shukla Saptami',
    holiday: 'Republic Day',
    class: 'holiday-red',
    tooltip: 'Indian Republic Day',
  },

  // --- FEBRUARY 2026 ---
  {
    date: '2026-02-01',
    gregorianDay: 1,
    tithi: 'Magha Purnima',
    holiday: 'Magha Purnima Vrat',
    class: 'holiday-green',
    tooltip: 'Magha Purnima Vrat',
  },
  {
    date: '2026-02-15',
    gregorianDay: 15,
    tithi: 'Krishna Chaturdashi',
    holiday: 'Maha Shivaratri',
    class: 'holiday-red',
    tooltip: 'Maha Shivaratri',
  },

  // --- MARCH 2026 ---
  {
    date: '2026-03-03',
    gregorianDay: 3,
    tithi: 'Phalguna Purnima',
    holiday: 'Holika Dahan',
    class: 'holiday-green',
    tooltip: 'Holika Dahan / Chhoti Holi',
  },
  {
    date: '2026-03-04',
    gregorianDay: 4,
    tithi: 'Chaitra Pratipada',
    holiday: 'Holi',
    class: 'holiday-red',
    tooltip: 'Holi (Dhulandi)',
  },
  {
    date: '2026-03-19',
    gregorianDay: 19,
    tithi: 'Shukla Pratipada',
    holiday: 'Ugadi / Gudi Padwa',
    class: 'holiday-red',
    tooltip: 'Ugadi (Yugadi) / Gudi Padwa / Chaitra Navratri Begins',
  },
  {
    date: '2026-03-26',
    gregorianDay: 26,
    tithi: 'Shukla Navami',
    holiday: 'Rama Navami',
    class: 'holiday-green',
    tooltip: 'Rama Navami',
  },
  {
    date: '2026-03-31',
    gregorianDay: 31,
    tithi: 'Shukla Trayodashi',
    holiday: 'Mahavir Jayanti',
    class: 'holiday-red',
    tooltip: 'Mahavir Jayanti',
  },

  // --- APRIL 2026 ---
  {
    date: '2026-04-02',
    gregorianDay: 2,
    tithi: 'Chaitra Purnima',
    holiday: 'Hanuman Jayanti',
    class: 'holiday-green',
    tooltip: 'Hanuman Jayanti',
  },
  {
    date: '2026-04-03',
    gregorianDay: 3,
    tithi: 'Krishna Pratipada',
    holiday: 'Good Friday',
    class: 'holiday-red',
    tooltip: 'Good Friday',
  },
  {
    date: '2026-04-14',
    gregorianDay: 14,
    tithi: 'Krishna Dwadashi', // Varuthini Ekadashi tithi
    holiday: 'Ambedkar Jayanti',
    class: 'holiday-red',
    tooltip: 'Dr. B.R. Ambedkar Jayanthi / Vaisakhi',
  },
  {
    date: '2026-04-19',
    gregorianDay: 19,
    tithi: 'Vaishakha Tritiya',
    holiday: 'Akshaya Tritiya',
    class: 'holiday-green',
    tooltip: 'Akshaya Tritiya / Parashurama Jayanti',
  },

  // --- MAY 2026 ---
  {
    date: '2026-05-01',
    gregorianDay: 1,
    tithi: 'Vaishakha Purnima',
    holiday: 'May Day / Buddha Purnima',
    class: 'holiday-red',
    tooltip: 'May Day / Buddha Purnima',
  },

  // --- AUGUST 2026 ---
  {
    date: '2026-08-15',
    gregorianDay: 15,
    tithi: 'Shravana Trayodashi',
    holiday: 'Independence Day',
    class: 'holiday-red',
    tooltip: 'Indian Independence Day',
  },
  {
    date: '2026-08-28',
    gregorianDay: 28,
    tithi: 'Shravana Purnima',
    holiday: 'Raksha Bandhan',
    class: 'holiday-green',
    tooltip: 'Raksha Bandhan / Shravana Purnima Vrat',
  },

  // --- SEPTEMBER 2026 ---
  {
    date: '2026-09-04',
    gregorianDay: 4,
    tithi: 'Krishna Ashtami',
    holiday: 'Janmashtami',
    class: 'holiday-green',
    tooltip: 'Shree Krishna Janmashtami',
  },
  {
    date: '2026-09-14',
    gregorianDay: 14,
    tithi: 'Shukla Chaturthi',
    holiday: 'Ganesh Chaturthi',
    class: 'holiday-red',
    tooltip: 'Ganesh Chaturthi / Varasiddhi Vinayaka Vrata',
  },

  // --- OCTOBER 2026 ---
  {
    date: '2026-10-02',
    gregorianDay: 2,
    tithi: 'Krishna Panchami',
    holiday: 'Gandhi Jayanti',
    class: 'holiday-red',
    tooltip: 'Mahatma Gandhi Jayanti',
  },
  {
    date: '2026-10-11',
    gregorianDay: 11,
    tithi: 'Ashwin Pratipada',
    holiday: 'Sharad Navratri Start',
    class: 'holiday-green',
    tooltip: 'Sharad Navratri / Ghatasthapana',
  },
  {
    date: '2026-10-20',
    gregorianDay: 20,
    tithi: 'Ashwin Navami/Dashami',
    holiday: 'Mahanavami / Ayudha Puja',
    class: 'holiday-red',
    tooltip: 'Maha Navami / Ayudha Pooja',
  },
  {
    date: '2026-10-21',
    gregorianDay: 21,
    tithi: 'Ashwin Dashami',
    holiday: 'Vijayadasami / Dussehra',
    class: 'holiday-red',
    tooltip: 'Vijayadasami / Dussehra',
  },

  // --- NOVEMBER 2026 (Diwali Period) ---
  {
    date: '2026-11-06',
    gregorianDay: 6,
    tithi: 'Krishna Trayodashi',
    holiday: 'Dhanteras',
    class: 'holiday-green',
    tooltip: 'Dhan Teras / Lakshmi Puja Start',
  },
  {
    date: '2026-11-08',
    gregorianDay: 8,
    tithi: 'Kartik Amavasya',
    holiday: 'Diwali / Deepavali',
    class: 'holiday-red',
    tooltip: 'Diwali (Deepavali) / Lakshmi Puja',
  },
  {
    date: '2026-11-10',
    gregorianDay: 10,
    tithi: 'Shukla Dwitiya',
    holiday: 'Govardhan Puja',
    class: 'holiday-green',
    tooltip: 'Balipadyami / Govardhan Puja',
  },
  {
    date: '2026-11-11',
    gregorianDay: 11,
    tithi: 'Shukla Tritiya',
    holiday: 'Bhai Dooj',
    class: 'holiday-green',
    tooltip: 'Bhai Dooj',
  },
  {
    date: '2026-11-24',
    gregorianDay: 24,
    tithi: 'Kartik Purnima',
    holiday: 'Guru Nanak Jayanti',
    class: 'holiday-red',
    tooltip: 'Guru Nanak Jayanti / Kartik Purnima',
  },

  // --- DECEMBER 2026 ---
  {
    date: '2026-12-25',
    gregorianDay: 25,
    tithi: 'Shukla Purnima',
    holiday: 'Christmas Day',
    class: 'holiday-red',
    tooltip: 'Christmas Day',
  },
];