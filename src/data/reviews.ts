import { client } from "@/config/client";

export interface Review {
  id: number;
  name: string;
  date: string;
  rating: 5;
  text: string;
}

export const reviewsSummary = {
  totalReviews: 10,
  averageRating: 5.0,
  fiveStarPercentage: 100,
  googleReviewUrl: "#",
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Esta Ward",
    date: "a year ago",
    rating: 5,
    text: "Fantastic! What a breath of fresh air to have met Cameron & Clay! So professional, kind and thoughtful. The Laminate flooring they laid is absolutely flawless. Beautiful job and they hoovered all the way through fitting the floor and left the rooms exactly how they found them! Perfect carpentry and I won't use anyone else now! Thank you guys.",
  },
  {
    id: 2,
    name: "Will Foster",
    date: "2 years ago",
    rating: 5,
    text: "The lads did an amazing job fitting my new kitchen when my original kitchen fitters let me down. Couldn't fault their attention to detail and professionalism throughout. They even hung a few internal doors for me while they were here. Already recommended them to friends and family and will be using them again! Top blokes.",
  },
  {
    id: 3,
    name: "Leigh-anne Mitchell",
    date: "a year ago",
    rating: 5,
    text: "Cam and his team did an amazing job transforming my salon to a high standard, putting up stud walls, a panelled feature wall and plenty of other jobs too. Always tidied up after themselves and safely locked the shop up when finished for the day. Very happy with the quality of work. Thanks guys.",
  },
  {
    id: 4,
    name: "Gabrielle Farmer",
    date: "2 years ago",
    rating: 5,
    text: "Excellent service, we have had Clay & Cam in to do our garden and kitchen and both were finished to an exceptional standard! You will never meet 2 more hard working and dedicated lads who will make sure everything is done to an extremely high standard. Can't recommend enough!",
  },
  {
    id: 5,
    name: "Rob McKenzie-Watkins",
    date: "2 years ago",
    rating: 5,
    text: "Cameron and Clay have both worked closely with me over the last 2 years and I cannot recommend them enough. From help project managing to taking full charge of all carpentry throughout the build. I look forward to the next project we can work together!",
  },
  {
    id: 6,
    name: "Richard Crease",
    date: "a year ago",
    rating: 5,
    text: "We had an excellent service from Clay and his team. They made a great job of constructing a small patio area in the corner of our garden. They were exceptionally professional and tidy workers throughout the two days they were here. Highly recommend.",
  },
  {
    id: 7,
    name: "Jacqueline Crack",
    date: "a year ago",
    rating: 5,
    text: "Having just completed a 12 month 'back to brick' renovation project, 100% recommend Urban. Cam provided flexible, innovative and creative joinery solutions and honestly we couldn't have done it without him.",
  },
  {
    id: 8,
    name: "Tom Walsh",
    date: "2 years ago",
    rating: 5,
    text: "After getting in touch with Clay and Cam through a recommendation they fitted my new kitchen. Both were great throughout the whole process and really pleased with their work. Thanks again.",
  },
];
