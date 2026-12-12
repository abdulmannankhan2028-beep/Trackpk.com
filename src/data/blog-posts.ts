import careImage from "@/assets/blog/blog-care.webp";
import sizeImage from "@/assets/blog/blog-size.webp";
import styleImage from "@/assets/blog/blog-style.webp";

export type BlogSection = { heading: string; paragraphs: string[]; tips?: string[] };
export type BlogPost = {
  slug: string;
  title: string;
  /** Short summary shown on blog cards. */
  body: string;
  image: string;
  imageAlt: string;
  readMinutes: number;
  date: string;
  sections: BlogSection[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-choose-your-size",
    title: "How to choose your size",
    body: "Our sets come in M, L, XL and XXL. If you are between sizes, pick the larger one for a relaxed fit, or message us on WhatsApp and we will help.",
    image: sizeImage,
    imageAlt: "A tracksuit laid flat next to a measuring tape and a size tag",
    readMinutes: 4,
    date: "2026-10-02",
    sections: [
      {
        heading: "Start with a tracksuit you already love",
        paragraphs: [
          "The easiest way to find your size is to take a jacket that already fits you well and lay it flat. Measure straight across the chest, just under the arms, then measure from the top of the shoulder down to the hem.",
          "Compare those two numbers with the size guide on each product page. If your favourite jacket sits between two of our sizes, the larger one will feel relaxed and the smaller one will feel sporty and close.",
        ],
      },
      {
        heading: "Our sizes at a glance",
        paragraphs: ["Every TRACK.PK set comes in four sizes. As a simple guide:"],
        tips: [
          "M — fits most people around 5'5\" to 5'8\" with a slim to regular build.",
          "L — our most popular size, for around 5'8\" to 5'11\" with a regular build.",
          "XL — for a taller frame or broader shoulders, around 5'11\" to 6'1\".",
          "XXL — a roomy fit for 6'1\" and above, or anyone who likes extra space.",
        ],
      },
      {
        heading: "Trousers: waist and length",
        paragraphs: [
          "Our trousers have an elastic waist with a drawcord, so the waist is forgiving. Length is what matters most: if you are tall for your size, go one size up so the cuffs sit on your trainers instead of above the ankle.",
        ],
      },
      {
        heading: "Still not sure? Just ask",
        paragraphs: [
          "Send us your height, weight and the fit you like on WhatsApp. We reply quickly and will tell you the size we would pick. And if it still is not right, our exchange policy has you covered.",
        ],
      },
    ],
  },
  {
    slug: "keeping-your-tracksuit-like-new",
    title: "Keeping your tracksuit like new",
    body: "Wash cold and inside out, skip the bleach, and dry on low or on a line. Your colors stay sharper for longer.",
    image: careImage,
    imageAlt: "A folded black tracksuit beside a laundry basket and gentle detergent",
    readMinutes: 3,
    date: "2026-10-16",
    sections: [
      {
        heading: "Wash cold, inside out",
        paragraphs: [
          "Turn the jacket and trousers inside out and close the zip before washing. This protects the stripes, the logo and the outer surface from rubbing against other clothes.",
          "Use cold or lukewarm water (30°C or below) on a gentle cycle. Hot water fades dark colours and can loosen the elastic in the waistband and cuffs.",
        ],
      },
      {
        heading: "What to avoid",
        paragraphs: ["A few small habits make a big difference to how long your set lasts:"],
        tips: [
          "No bleach — even on white stripes. It weakens the fabric and turns it yellow.",
          "Skip heavy fabric softener; it leaves a film that stops the fabric from breathing.",
          "Do not iron directly on printed logos or stripes.",
          "Wash dark sets with dark colours for the first few washes.",
        ],
      },
      {
        heading: "Drying and storing",
        paragraphs: [
          "Hang it on a line in the shade, or tumble dry on the lowest setting. Strong sunlight fades black and green sets quickly.",
          "Fold the trousers and hang the jacket on a wide hanger so the shoulders keep their shape. Treated this way, your tracksuit will look new season after season.",
        ],
      },
    ],
  },
  {
    slug: "from-warm-up-to-wind-down",
    title: "From warm-up to wind-down",
    body: "Wear the jacket zipped for training, open over a tee for errands, and the trousers with clean trainers for an easy everyday look.",
    image: styleImage,
    imageAlt:
      "A man wearing a green tracksuit with a white tee and white trainers on a city street",
    readMinutes: 4,
    date: "2026-11-01",
    sections: [
      {
        heading: "For training",
        paragraphs: [
          "Zip the jacket up for your warm-up and keep it on until you are properly warm. Once you get going, tie it round your waist or hang it up — the trousers taper at the ankle, so they stay out of the way while you move.",
        ],
      },
      {
        heading: "For errands and coffee",
        paragraphs: [
          "Wear the jacket open over a plain white or black tee. It looks relaxed but put-together, and it works just as well at the market as at a café with friends.",
        ],
        tips: [
          "A white tee makes a dark set look crisp and fresh.",
          "Clean white trainers are the easiest match for every colour.",
          "Add a simple watch or a cap — nothing more is needed.",
        ],
      },
      {
        heading: "For travel and wind-down",
        paragraphs: [
          "On long drives, flights or bus trips, a tracksuit is the most comfortable thing you can wear. Soft fabric, an elastic waist and deep pockets for your phone and keys.",
          "Back home, swap the trainers for slides and the tee for a hoodie, and your set becomes your favourite thing to relax in.",
        ],
      },
      {
        heading: "Mix and match",
        paragraphs: [
          "You do not always have to wear the full set. The jacket looks great with jeans, and the trousers pair well with a plain sweatshirt. One set, many outfits.",
        ],
      },
    ],
  },
];

export function findBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
