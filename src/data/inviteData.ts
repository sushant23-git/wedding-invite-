export type Language = 'en' | 'ar';

export interface TimelineEvent {
  time: string;
  title: string;
  subtitle?: string;
}

export interface TimelineGroup {
  date: string;
  events: TimelineEvent[];
}

export interface InviteContent {
  langLabel: string;
  musicPlay: string;
  musicMute: string;
  scrollCue: string;
  tapToOpen: string;
  doorSubtitle: string;
  eyebrow: string;
  groomName: string;
  groomLineage: string;
  groomCredentials: string;
  ampersand: string;
  brideName: string;
  brideLineage: string;
  brideCredentials: string;
  welcomeMessage: string;
  scratch: {
    heading: string;
    hint: string;
    revealAll: string;
    reset: string;
    youreInvited: string;
    date: string;
    day: string;
    time: string;
    saveTheDate: string;
    addGoogleCalendar: string;
  };
  countdown: {
    heading: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    celebrationBegun: string;
  };
  timeline: {
    heading: string;
    groups: TimelineGroup[];
  };
  venue: {
    heading: string;
    name: string;
    address: string;
    openMaps: string;
    directionsHint: string;
  };
  dressCode: {
    heading: string;
    womenLabel: string;
    womenDesc: string;
    menLabel: string;
    menDesc: string;
  };
  preWedding: {
    heading: string;
    groups: TimelineGroup[];
  };
  transportation: {
    heading: string;
    description: string;
  };
  accommodation: {
    heading: string;
    descriptionPrefix: string;
    code: string;
    descriptionSuffix: string;
    copyCode: string;
    copied: string;
  };
  gifts: {
    heading: string;
    description: string;
  };
  rsvp: {
    heading: string;
    nameLabel: string;
    namePlaceholder: string;
    attendingLabel: string;
    attendingPlaceholder: string;
    attendingOptions: { value: string; label: string }[];
    guestsLabel: string;
    guestsPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    thankYouTitle: string;
    thankYouBody: string;
    editRsvp: string;
    validationName: string;
    validationStatus: string;
  };
  footer: {
    closing: string;
    couple: string;
    brand: string;
    useDesign: string;
    backToTop: string;
    replayDoors: string;
  };
}

export const EVENT_ISO_START = '2027-01-31T10:30:00Z';
export const EVENT_ISO_END = '2027-01-31T16:30:00Z';

export const VENUE_COORDS = {
  lat: 51.509865,
  lng: -0.118092,
  query: 'Grand Palace Hall, Central London, UK',
};

export const INVITE_CONTENT: Record<Language, InviteContent> = {
  en: {
    langLabel: 'العربية',
    musicPlay: 'Play Music',
    musicMute: 'Pause Music',
    scrollCue: 'Scroll to Open',
    tapToOpen: 'Tap to Open',
    doorSubtitle: 'Wedding Invitation',
    eyebrow: "We're getting married",
    groomName: 'Zayn',
    groomLineage: 'Son of Mr. & Mrs. Malik',
    groomCredentials: 'B.E., M.S. Data Scientist',
    ampersand: '&',
    brideName: 'Nora',
    brideLineage: 'Daughter of Mr. & Mrs. Nasser',
    brideCredentials: 'MBBS, M.D Pediatrician',
    welcomeMessage:
      'We are honored to welcome you to the Wedding ceremony of Zayn & Nora. As they begin their journey together in faith and love, we thank you for being part of this blessed occasion ❤',
    scratch: {
      heading: 'Scratch to Reveal',
      hint: 'Gently rub the heart with your finger or cursor',
      revealAll: 'Reveal All',
      reset: 'Scratch Again',
      youreInvited: "You're Invited!",
      date: 'January 31, 2027',
      day: 'Sunday',
      time: '10:30 AM',
      saveTheDate: 'Save the Date (.ics)',
      addGoogleCalendar: 'Add to Google Calendar',
    },
    countdown: {
      heading: 'Counting Down to Forever',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      celebrationBegun: 'The celebration has begun!',
    },
    timeline: {
      heading: 'Program Timeline',
      groups: [
        {
          date: 'Sunday, Jan 31, 2027',
          events: [
            {
              time: '10:00 AM',
              title: 'Guest Arrival',
              subtitle: 'We welcome you.. ❤',
            },
            {
              time: '10:30 AM',
              title: 'Wedding Ceremony',
              subtitle: 'Your presence means a lot!',
            },
          ],
        },
        {
          date: 'Tuesday, Feb 2, 2027',
          events: [
            {
              time: '7:30 PM',
              title: 'Reception',
              subtitle: 'Dinner, music & joyful celebration',
            },
          ],
        },
      ],
    },
    venue: {
      heading: 'Venue',
      name: 'Grand Palace Hall',
      address: 'City centre, London',
      openMaps: 'Open in Google Maps',
      directionsHint: 'Central London · Easy Underground & Shuttle Access',
    },
    dressCode: {
      heading: 'Dress Code',
      womenLabel: 'Women',
      womenDesc: 'Elegant formal attire in pastel or jewel tones',
      menLabel: 'Men',
      menDesc: 'Suit or traditional formal wear',
    },
    preWedding: {
      heading: 'Pre-Wedding Events',
      groups: [
        {
          date: 'Thursday, Jan 28, 2027',
          events: [
            {
              time: '8:30 PM',
              title: 'Mahendi',
              subtitle: "At Bride's House",
            },
          ],
        },
        {
          date: 'Friday, Jan 29, 2027',
          events: [
            {
              time: '8:00 PM',
              title: 'Haldi',
              subtitle: "At Groom's House",
            },
          ],
        },
      ],
    },
    transportation: {
      heading: 'Transportation',
      description:
        'Shuttle service will be available from the city center to the venue. Pickup point: Central Station at 3:30 PM.',
    },
    accommodation: {
      heading: 'Accommodation',
      descriptionPrefix:
        'Special rates at The Grand Palace Hotel (5 min from venue). Use code ',
      code: 'WEDDING2026',
      descriptionSuffix: ' when booking.',
      copyCode: 'Copy Code',
      copied: 'Copied!',
    },
    gifts: {
      heading: 'Gifts',
      description:
        'Your love, blessings, and presence are the greatest gifts we could ever ask for.',
    },
    rsvp: {
      heading: 'RSVP',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your full name',
      attendingLabel: 'Will you be attending?',
      attendingPlaceholder: 'Select...',
      attendingOptions: [
        { value: 'yes-all', label: 'Joyfully Attending All Events' },
        { value: 'yes-ceremony', label: 'Attending Wedding Ceremony Only' },
        { value: 'yes-reception', label: 'Attending Reception Only' },
        { value: 'no', label: 'Regretfully Unable to Attend' },
      ],
      guestsLabel: 'Number of Guests',
      guestsPlaceholder: 'e.g., 2',
      messageLabel: 'Your Message',
      messagePlaceholder: 'Write your wishes for Zayn & Nora...',
      submit: 'Send Message',
      thankYouTitle: 'Thank You for Your RSVP!',
      thankYouBody:
        'Your warm wishes and response have been recorded. We cannot wait to celebrate together.',
      editRsvp: 'Update Response',
      validationName: 'Please enter your name.',
      validationStatus: 'Please select whether you will be attending.',
    },
    footer: {
      closing: "We can't wait to celebrate with you!",
      couple: 'Zayn & Nora',
      brand: 'Royal Grace · Zayn & Nora',
      useDesign: 'Back to Top',
      backToTop: 'Back to Top',
      replayDoors: 'Replay Entrance',
    },
  },
  ar: {
    langLabel: 'English',
    musicPlay: 'تشغيل الموسيقى',
    musicMute: 'إيقاف الموسيقى',
    scrollCue: 'مرر لفتح الدعوة',
    tapToOpen: 'اضغط لفتح الدعوة',
    doorSubtitle: 'دعوة زفاف',
    eyebrow: 'نتشرف بدعوتكم لحفل زفافنا',
    groomName: 'زين',
    groomLineage: 'نجل السيد والسيدة مالك',
    groomCredentials: 'بكالوريوس وماجستير علوم البيانات',
    ampersand: 'و',
    brideName: 'نورا',
    brideLineage: 'كريمة السيد والسيدة ناصر',
    brideCredentials: 'دكتوراه في طب الأطفال',
    welcomeMessage:
      'يشرفنا الترحيب بكم في حفل زفاف زين ونورا. ومع بداية رحلتهما معاً بالإيمان والمحبة، نشكركم لمشاركتنا هذه المناسبة المباركة ❤',
    scratch: {
      heading: 'امسح للكشف عن الموعد',
      hint: 'مرر إصبعك أو المؤشر فوق القلب بلطف',
      revealAll: 'كشف الكل',
      reset: 'إعادة المسح',
      youreInvited: 'أهلاً وسهلاً بكم!',
      date: '٣١ يناير ٢٠٢٧',
      day: 'الأحد',
      time: '١٠:٣٠ صباحاً',
      saveTheDate: 'احفظ الموعد (.ics)',
      addGoogleCalendar: 'إضافة إلى تقويم Google',
    },
    countdown: {
      heading: 'العد التنازلي ليوم العمر',
      days: 'أيام',
      hours: 'ساعات',
      minutes: 'دقائق',
      seconds: 'ثوانٍ',
      celebrationBegun: 'لقد بدأ الاحتفال!',
    },
    timeline: {
      heading: 'برنامج الحفل',
      groups: [
        {
          date: 'الأحد، ٣١ يناير ٢٠٢٧',
          events: [
            {
              time: '١٠:٠٠ ص',
              title: 'استقبال الضيوف',
              subtitle: 'أهلاً بكم.. ❤',
            },
            {
              time: '١٠:٣٠ ص',
              title: 'مراسم الزفاف',
              subtitle: 'حضوركم يسعدنا ويكمل فرحتنا!',
            },
          ],
        },
        {
          date: 'الثلاثاء، ٢ فبراير ٢٠٢٧',
          events: [
            {
              time: '٧:٣٠ م',
              title: 'حفل الاستقبال',
              subtitle: 'عشاء وموسيقى واحتفال بهيج',
            },
          ],
        },
      ],
    },
    venue: {
      heading: 'مكان الحفل',
      name: 'قاعة القصر الكبير (Grand Palace Hall)',
      address: 'وسط المدينة، لندن',
      openMaps: 'افتح في خرائط Google',
      directionsHint: 'وسط لندن · وصول سهل بالمترو والحافلات',
    },
    dressCode: {
      heading: 'الزي الرسمي',
      womenLabel: 'النساء',
      womenDesc: 'أزياء رسمية أنيقة بألوان الباستيل أو الأحجار الكريمة',
      menLabel: 'الرجال',
      menDesc: 'بدلة رسمية أو زي تقليدي أنيق',
    },
    preWedding: {
      heading: 'احتفالات ما قبل الزفاف',
      groups: [
        {
          date: 'الخميس، ٢٨ يناير ٢٠٢٧',
          events: [
            {
              time: '٨:٣٠ م',
              title: 'ليلة الحناء (المهندي)',
              subtitle: 'في منزل العروس',
            },
          ],
        },
        {
          date: 'الجمعة، ٢٩ يناير ٢٠٢٧',
          events: [
            {
              time: '٨:٠٠ م',
              title: 'احتفال الهالدي',
              subtitle: 'في منزل العريس',
            },
          ],
        },
      ],
    },
    transportation: {
      heading: 'المواصلات',
      description:
        'تتوفر خدمة حافلات مجانية من وسط المدينة إلى قاعة الحفل. نقطة التجمع: المحطة المركزية الساعة ٣:٣٠ عصراً.',
    },
    accommodation: {
      heading: 'الإقامة الفندقية',
      descriptionPrefix:
        'أسعار خاصة لضيوفنا في فندق القصر الكبير (٥ دقائق من القاعة). استخدم الرمز ',
      code: 'WEDDING2026',
      descriptionSuffix: ' عند الحجز.',
      copyCode: 'نسخ الرمز',
      copied: 'تم النسخ!',
    },
    gifts: {
      heading: 'الهدايا',
      description:
        'محبتكم ودعاؤكم وحضوركم معنا هو أجمل هدية يمكن أن نتمناها.',
    },
    rsvp: {
      heading: 'تأكيد الحضور',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك الكريم',
      attendingLabel: 'هل ستحضر الحفل؟',
      attendingPlaceholder: 'اختر...',
      attendingOptions: [
        { value: 'yes-all', label: 'سأحضر جميع الفعاليات بكل سرور' },
        { value: 'yes-ceremony', label: 'سأحضر مراسم الزفاف فقط' },
        { value: 'yes-reception', label: 'سأحضر حفل الاستقبال فقط' },
        { value: 'no', label: 'أعتذر عن عدم التمكن من الحضور' },
      ],
      guestsLabel: 'عدد الضيوف',
      guestsPlaceholder: 'مثال: ٢',
      messageLabel: 'رسالتك للعروسين',
      messagePlaceholder: 'اكتب تمنياتك الجميلة لزين ونورا...',
      submit: 'إرسال التأكيد',
      thankYouTitle: 'شكراً لتأكيد حضوركم!',
      thankYouBody:
        'تم حفظ ردكم وأمنياتكم الغالية. نتطلع بشوق للاحتفال معكم.',
      editRsvp: 'تعديل الرد',
      validationName: 'يرجى إدخال الاسم.',
      validationStatus: 'يرجى اختيار حالة الحضور.',
    },
    footer: {
      closing: 'نتطلع بشوق للاحتفال معكم!',
      couple: 'زين ونورا',
      brand: 'Royal Grace · زين ونورا',
      useDesign: 'العودة للأعلى',
      backToTop: 'العودة للأعلى',
      replayDoors: 'إعادة عرض البداية',
    },
  },
};
