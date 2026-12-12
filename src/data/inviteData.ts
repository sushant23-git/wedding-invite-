export type Language = 'en' | 'hi';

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
  monogram: string;
  eyebrow: string;
  groomName: string;
  ampersand: string;
  brideName: string;
  heroDateLine: string;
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
    homeVenueLabel: string;
    homeVenueName: string;
    homeVenueAddress: string;
    homeVenueMaps: string;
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
    backToTop: string;
    replayDoors: string;
  };
}

// Friday, 18 December 2026 at 7:00 PM IST (+05:30)
export const EVENT_ISO_START = '2026-12-18T19:00:00+05:30';

export const VENUE_COORDS = {
  lat: 21.1865,
  lng: 79.134,
  query:
    'Royal Celebration Naka No 2, Near Shagun Lawn, Kamptee Road, Nagpur 440026',
  homeQuery:
    'Ashirwad, Plot No. 77 Anupam Society, Friends Colony, Katol Road, Nagpur 440013',
};

export const INVITE_CONTENT: Record<Language, InviteContent> = {
  en: {
    langLabel: 'हिन्दी',
    musicPlay: 'Play Music',
    musicMute: 'Pause Music',
    scrollCue: 'Scroll to Open',
    tapToOpen: 'Tap to Open',
    doorSubtitle: 'Wedding Invitation',
    monogram: 'M & A',
    eyebrow: 'Seeking Your Blessings',
    groomName: 'Mayuresh',
    ampersand: '&',
    brideName: 'Anuja',
    heroDateLine: 'Friday, 18 December 2026 · 7:00 PM',
    welcomeMessage:
      'Mayuresh & Anuja seek your blessings as they unite in sacred marriage and celebrate this auspicious occasion. We cordially invite you to join us in warmth, joy, and togetherness ❤',
    scratch: {
      heading: 'Scratch to Reveal',
      hint: 'Gently rub the heart with your finger or cursor',
      revealAll: 'Reveal All',
      reset: 'Scratch Again',
      youreInvited: "You're Invited!",
      date: 'December 18, 2026',
      day: 'Friday',
      time: '7:00 PM',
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
      heading: 'Wedding Program',
      groups: [
        {
          date: 'Friday, Dec 18, 2026',
          events: [
            {
              time: '7:00 PM',
              title: 'Sacred Wedding Ceremony',
              subtitle:
                'Royal Celebration, Naka No. 2, Near Shagun Lawn, Kamptee Road, Nagpur',
            },
          ],
        },
      ],
    },
    venue: {
      heading: 'Venue',
      name: 'Royal Celebration, Naka No. 2',
      address: 'Near Shagun Lawn, Kamptee Road, Nagpur - 440026',
      openMaps: 'Open in Google Maps',
      directionsHint: 'Wedding Ceremony & Sangeet Night Venue',
      homeVenueLabel: 'Mehendi & Haldi Venue',
      homeVenueName: 'Ashirwad, Plot No. 77',
      homeVenueAddress:
        'Anupam Society, Friends Colony, Katol Road, Nagpur - 440013',
      homeVenueMaps: 'Directions to Ashirwad',
    },
    dressCode: {
      heading: 'Dress Code',
      womenLabel: 'Women',
      womenDesc:
        'Traditional ethnic attire, saree, lehenga, or festive pastel & jewel tones',
      menLabel: 'Men',
      menDesc: 'Kurta-pajama, sherwani, bandhgala, or formal suit',
    },
    preWedding: {
      heading: 'Pre-Wedding Events',
      groups: [
        {
          date: 'Wednesday, Dec 16, 2026',
          events: [
            {
              time: 'Daytime',
              title: "Anuja's Mehendi Ceremony",
              subtitle:
                'Ashirwad, Plot No. 77, Anupam Society, Friends Colony, Katol Road, Nagpur',
            },
          ],
        },
        {
          date: 'Thursday, Dec 17, 2026',
          events: [
            {
              time: '12:00 PM',
              title: 'Haldi Ceremony',
              subtitle:
                'Ashirwad, Plot No. 77, Anupam Society, Friends Colony, Katol Road, Nagpur - 440013',
            },
            {
              time: 'Evening',
              title: 'Sangeet Night',
              subtitle:
                'Royal Celebration, Naka No. 2, Near Shagun Lawn, Kamptee Road, Nagpur - 440026',
            },
          ],
        },
      ],
    },
    gifts: {
      heading: 'Blessings & Wishes',
      description:
        'Your love, blessings, and gracious presence are the greatest gifts we could ever ask for.',
    },
    rsvp: {
      heading: 'RSVP',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your full name',
      attendingLabel: 'Will you be attending?',
      attendingPlaceholder: 'Select...',
      attendingOptions: [
        { value: 'yes-all', label: 'Joyfully Attending All Ceremonies' },
        { value: 'yes-wedding', label: 'Attending Wedding Ceremony (Dec 18)' },
        {
          value: 'yes-prewedding',
          label: 'Attending Pre-Wedding Events (Dec 16–17)',
        },
        { value: 'no', label: 'Regretfully Unable to Attend' },
      ],
      guestsLabel: 'Number of Guests',
      guestsPlaceholder: 'e.g., 2',
      messageLabel: 'Your Blessings & Message',
      messagePlaceholder:
        'Write your warm wishes for Mayuresh & Anuja...',
      submit: 'Send Message',
      thankYouTitle: 'Thank You for Your RSVP!',
      thankYouBody:
        'Your warm wishes and response have been recorded. We look forward to celebrating with you in Nagpur.',
      editRsvp: 'Update Response',
      validationName: 'Please enter your name.',
      validationStatus: 'Please select whether you will be attending.',
    },
    footer: {
      closing: "We can't wait to celebrate with you!",
      couple: 'Mayuresh & Anuja',
      brand: 'Mayuresh & Anuja · Nagpur, Dec 2026',
      backToTop: 'Back to Top',
      replayDoors: 'Replay Entrance',
    },
  },
  hi: {
    langLabel: 'English',
    musicPlay: 'संगीत चलाएं',
    musicMute: 'संगीत रोकें',
    scrollCue: 'नीचे स्क्रॉल करें',
    tapToOpen: 'खोलने के लिए टैप करें',
    doorSubtitle: 'विवाह निमंत्रण',
    monogram: 'M & A',
    eyebrow: 'स्नेहिल आमंत्रण',
    groomName: 'मयूरेश',
    ampersand: 'एवं',
    brideName: 'अनुजा',
    heroDateLine: 'शुक्रवार, 18 दिसम्बर 2026 · शाम 7:00 बजे',
    welcomeMessage:
      'मयूरेश एवं अनुजा के पावन परिणय सूत्र में बंधने के शुभ अवसर पर आप सपरिवार सादर आमंत्रित हैं। आपका स्नेह और आशीर्वाद हमारे लिए अनमोल है ❤',
    scratch: {
      heading: 'तिथि देखने के लिए स्क्रैच करें',
      hint: 'अपनी उंगली या कर्सर से दिल को हल्के से रगड़ें',
      revealAll: 'सभी देखें',
      reset: 'फिर से स्क्रैच करें',
      youreInvited: 'आप सादर आमंत्रित हैं!',
      date: '18 दिसम्बर 2026',
      day: 'शुक्रवार',
      time: 'शाम 7:00 बजे',
      saveTheDate: 'तारीख सहेजें (.ics)',
      addGoogleCalendar: 'Google कैलेंडर में जोड़ें',
    },
    countdown: {
      heading: 'शुभ घड़ी की प्रतीक्षा',
      days: 'दिन',
      hours: 'घंटे',
      minutes: 'मिनट',
      seconds: 'सेकंड',
      celebrationBegun: 'शुभ उत्सव प्रारंभ हो चुका है!',
    },
    timeline: {
      heading: 'विवाह कार्यक्रम',
      groups: [
        {
          date: 'शुक्रवार, 18 दिसम्बर 2026',
          events: [
            {
              time: 'शाम 7:00 बजे',
              title: 'शुभ विवाह समारोह',
              subtitle:
                'रॉयल सेलिब्रेशन, नाका नं. 2, शगुन लॉन के पास, कामठी रोड, नागपुर',
            },
          ],
        },
      ],
    },
    venue: {
      heading: 'विवाह स्थल',
      name: 'रॉयल सेलिब्रेशन, नाका नं. 2',
      address: 'शगुन लॉन के पास, कामठी रोड, नागपुर - 440026',
      openMaps: 'Google Maps में खोलें',
      directionsHint: 'विवाह एवं संगीत समारोह स्थल',
      homeVenueLabel: 'मेहंदी एवं हल्दी स्थल',
      homeVenueName: 'आशीर्वाद, प्लॉट नं. 77',
      homeVenueAddress:
        'अनुपम सोसाइटी, फ्रेंड्स कॉलोनी, काटोल रोड, नागपुर - 440013',
      homeVenueMaps: 'आशीर्वाद का मार्ग देखें',
    },
    dressCode: {
      heading: 'परिधान',
      womenLabel: 'महिलाएं',
      womenDesc: 'पारंपरिक साड़ी, लहंगा या उत्सव के पेस्टल व सुंदर परिधान',
      menLabel: 'पुरुष',
      menDesc: 'कुर्ता-पायजामा, शेरवानी, बंदगला या औपचारिक सूट',
    },
    preWedding: {
      heading: 'विवाह पूर्व कार्यक्रम',
      groups: [
        {
          date: 'बुधवार, 16 दिसम्बर 2026',
          events: [
            {
              time: 'दिन में',
              title: 'अनुजा की मेहंदी रस्म',
              subtitle:
                'आशीर्वाद, प्लॉट नं. 77, अनुपम सोसाइटी, फ्रेंड्स कॉलोनी, काटोल रोड, नागपुर',
            },
          ],
        },
        {
          date: 'गुरुवार, 17 दिसम्बर 2026',
          events: [
            {
              time: 'दोपहर 12:00 बजे',
              title: 'हल्दी समारोह',
              subtitle:
                'आशीर्वाद, प्लॉट नं. 77, अनुपम सोसाइटी, फ्रेंड्स कॉलोनी, काटोल रोड, नागपुर - 440013',
            },
            {
              time: 'संध्या समय',
              title: 'संगीत संध्या',
              subtitle:
                'रॉयल सेलिब्रेशन, नाका नं. 2, शगुन लॉन के पास, कामठी रोड, नागपुर - 440026',
            },
          ],
        },
      ],
    },
    gifts: {
      heading: 'आशीर्वाद एवं शुभकामनाएं',
      description:
        'आपका स्नेह, आशीर्वाद और उपस्थिति ही हमारे लिए सबसे बड़ा उपहार है।',
    },
    rsvp: {
      heading: 'उपस्थिति की पुष्टि (RSVP)',
      nameLabel: 'आपका पूरा नाम',
      namePlaceholder: 'अपना नाम लिखें',
      attendingLabel: 'क्या आप समारोह में शामिल होंगे?',
      attendingPlaceholder: 'चुनें...',
      attendingOptions: [
        { value: 'yes-all', label: 'सभी कार्यक्रमों में सहर्ष उपस्थित रहेंगे' },
        {
          value: 'yes-wedding',
          label: 'केवल विवाह समारोह में उपस्थित रहेंगे (18 दिसम्बर)',
        },
        {
          value: 'yes-prewedding',
          label: 'विवाह पूर्व कार्यक्रमों में उपस्थित रहेंगे (16–17 दिसम्बर)',
        },
        { value: 'no', label: 'असमर्थ, हमारी हार्दिक शुभकामनाएं' },
      ],
      guestsLabel: 'अतिथियों की संख्या',
      guestsPlaceholder: 'उदा. 2',
      messageLabel: 'आपका संदेश व आशीर्वाद',
      messagePlaceholder: 'मयूरेश और अनुजा के लिए अपनी शुभकामनाएं लिखें...',
      submit: 'संदेश भेजें',
      thankYouTitle: 'आपकी प्रतिक्रिया के लिए धन्यवाद!',
      thankYouBody:
        'आपकी उपस्थिति और शुभकामनाएं सहेज ली गई हैं। नागपुर में आपके स्वागत की प्रतीक्षा है।',
      editRsvp: 'प्रतिक्रिया बदलें',
      validationName: 'कृपया अपना नाम दर्ज करें।',
      validationStatus: 'कृपया अपनी उपस्थिति का विकल्प चुनें।',
    },
    footer: {
      closing: 'आपके साथ इस खुशी का उत्सव मनाने के लिए हम उत्सुक हैं!',
      couple: 'मयूरेश एवं अनुजा',
      brand: 'मयूरेश एवं अनुजा · नागपुर, दिसम्बर 2026',
      backToTop: 'ऊपर जाएं',
      replayDoors: 'प्रवेश द्वार फिर देखें',
    },
  },
};
