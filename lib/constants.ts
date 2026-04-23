export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "React Developer Meetup 2026",
    image: "/images/event1.png",
    slug: "react-developer-meetup-2026",
    location: "Dhaka, Bangladesh",
    date: "2026-05-10",
    time: "10:00 AM",
  },
  {
    title: "Next.js Conference",
    image: "/images/event2.png",
    slug: "nextjs-conference",
    location: "Online",
    date: "2026-06-15",
    time: "7:00 PM",
  },
  {
    title: "AI & Future Tech Summit",
    image: "/images/event3.png",
    slug: "ai-future-tech-summit",
    location: "Singapore",
    date: "2026-07-20",
    time: "9:30 AM",
  },
  {
    title: "Startup Networking Event",
    image: "/images/event5.png",
    slug: "startup-networking-event",
    location: "San Francisco, USA",
    date: "2026-08-05",
    time: "6:00 PM",
  },
  {
    title: "Full Stack Bootcamp",
    image: "/images/event4.png",
    slug: "fullstack-bootcamp",
    location: "Dhaka, Bangladesh",
    date: "2026-09-12",
    time: "11:00 AM",
  },
];