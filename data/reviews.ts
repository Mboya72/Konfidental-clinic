export type Review = {
  quote: string;
  name: string;
  initials: string;
  localGuide?: boolean;
  reviewCount: number;
  photoCount?: number;
  timeAgo: string;
};

export const REVIEWS: Review[] = [
  {
    quote:
      "The most painfree root canal done ever. Always serving patients with a smile, Dr Heena is a tooth fairy as my daughter would say it.",
    name: "Anand Gadhia",
    initials: "AG",
    localGuide: true,
    reviewCount: 16,
    photoCount: 11,
    timeAgo: "3 months ago",
  },
  {
    quote:
      "A wonderful experience with Dr Heena. She has a healing hand and knows how to tackle the condition when it comes to teeth. My all time favourite Dentist in Nairobi.",
    name: "Shruti Sankpal",
    initials: "SS",
    reviewCount: 7,
    photoCount: 3,
    timeAgo: "3 years ago",
  },
  {
    quote:
      "Dr. Heena is an amazing Dentist and an amazing person. She treated my dad's tooth problem and he is very happy with the results. I highly recommend Dr. Heena.",
    name: "Vaibhav",
    initials: "V",
    localGuide: true,
    reviewCount: 12,
    photoCount: 10,
    timeAgo: "3 years ago",
  },
  {
    quote:
      'Heena has been fantastic. My kids have felt being so at ease with her. Thanks Heena… "Tooth" been told — you are the best ⭐️',
    name: "Sneha Mashru",
    initials: "SM",
    reviewCount: 6,
    photoCount: 2,
    timeAgo: "2 years ago",
  },
  {
    quote:
      "You surely leave the clinic with a smile, very professional, awesome technology.",
    name: "Thaddeus Bah Masika",
    initials: "TM",
    localGuide: true,
    reviewCount: 16,
    photoCount: 97,
    timeAgo: "8 years ago",
  },
  {
    quote:
      "Thoroughly professional, ultimate in hygiene, sound advice, extremely satisfied with the value for money.",
    name: "Suresh Kanotra",
    initials: "SK",
    reviewCount: 9,
    timeAgo: "4 years ago",
  },
];