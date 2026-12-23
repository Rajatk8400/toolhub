import type { ToolRecord } from "@/types/tool";
const defaults = { indexable: true, lastUpdated: "2026-12-23", author: "ToolArena Editorial" };
export const creativeTools: ToolRecord[] = [
  {
    ...defaults,
    category: "image",
    slug: "catalogue-maker",
    component: "CatalogMaker",
    toolName: "Product Catalogue Maker",
    h1: "Product Catalogue Maker",
    primaryKeyword: "online catalogue maker",
    secondaryKeywords: [
      "catalog generator",
      "product catalogue PDF",
      "price list maker",
      "catalogue design",
      "catalog maker",
      "wholesale line sheet",
    ],
    metaTitle: "Free Product Catalogue Maker | Download a PDF Catalog",
    metaDescription:
      "Create a product catalogue with photos, SKU, prices and your logo. Choose a layout, arrange pages and download a PDF or individual PNGs.",
    intro:
      "Give a buyer a product reference they can quote back to you. Put the SKU above the product name, then use the description for materials, pack size and lead time. A price such as ₹450 per carton is easier to compare than a number without a unit. Each page highlights one product, with your brand and contact repeated throughout.",
    howToUse: [
      "Replace the sample brand, contact and logo. Choose A4 for a print-oriented PDF.",
      "Add JPG, PNG or WebP photos. The first replaces the current image, and each additional photo creates another page.",
      "Edit every product name, SKU and price. Drag the photo to frame it. Use Split for a tall image or Classic for a wider shot.",
      "Delete any unused sample pages. Check page order and export the PDF.",
    ],
    faq: [
      {
        question: "Can I edit the downloaded PDF?",
        answer:
          "Pages in the PDF are flattened images. Save the editable draft in this browser before downloading. Only one catalogue draft is stored, subject to browser storage limits.",
      },
      {
        question: "How many products can I include?",
        answer:
          "A project holds up to 24 pages. For a larger range, export separate catalogues by product category.",
      },
    ],
    relatedTools: [
      "carousel-maker",
      "whatsapp-link-generator",
      "qr-code-generator",
      "image-compressor",
      "merge-pdf",
    ],
  },
  {
    ...defaults,
    category: "image",
    slug: "carousel-maker",
    component: "CarouselMaker",
    toolName: "Social Media Carousel Maker",
    h1: "Instagram & LinkedIn Carousel Maker",
    primaryKeyword: "instagram carousel maker",
    secondaryKeywords: [
      "carousel generator",
      "linkedin carousel PDF",
      "swipe post maker",
      "social media slides",
      "carousel design",
    ],
    metaTitle: "Free Instagram & LinkedIn Carousel Maker | PNG and PDF",
    metaDescription:
      "Design a carousel with editable slides, brand colours and your own images. Download a 1080 × 1350 PNG set, square posts or a multipage PDF.",
    intro:
      "Give each slide one job. Open with the result your reader wants, demonstrate how to get there, then finish with a practical next step. Start from the sample photo tutorial or replace it with your own product story. The same typeface, accent colour and handle carry through the deck.",
    howToUse: [
      "Choose 4:5 portrait or square. Set your brand and handle.",
      "Replace the sample headlines, body text and images. Pick a layout for each slide.",
      "Duplicate a slide to keep its styling, then move slides into reading order.",
      "Choose All PNGs for numbered files in a ZIP, or Download PDF for a document post.",
    ],
    faq: [
      {
        question: "Can I make a LinkedIn document carousel?",
        answer:
          "Yes. Download a PDF and preview its pages before attaching it as a document. ToolArena does not post to your account.",
      },
      {
        question: "How do I export just one slide?",
        answer: "Select its page number and choose Page PNG. Other slides remain in the editor.",
      },
    ],
    relatedTools: ["catalogue-maker", "social-media-image-resizer", "image-compressor", "word-counter"],
  },
  {
    ...defaults,
    category: "image",
    slug: "qr-code-generator",
    component: "QrMaker",
    toolName: "QR Code Generator",
    h1: "QR Code Generator",
    primaryKeyword: "free QR code generator",
    secondaryKeywords: ["link to QR code", "website QR maker", "QR PNG download", "static QR code"],
    metaTitle: "Free QR Code Generator for Links & Text | PNG Download",
    metaDescription:
      "Turn a link or short text into a static QR code. Preview and download a 1080 px PNG in your browser without registration.",
    intro:
      "Use a static QR code to connect printed material to an online destination. For a changing catalogue, encode a stable webpage address you control and update the PDF behind that address. A direct file link can break when you rename the file.",
    howToUse: [
      "Paste a full URL including https:// or enter short text.",
      "Download the PNG and keep the white border intact.",
      "Print a test copy and scan it at the distance a customer will use.",
    ],
    faq: [
      {
        question: "Does this QR code expire?",
        answer:
          "The image stores the original value directly. There is no subscription timer, but the destination must remain accessible.",
      },
      {
        question: "Can I see scan counts?",
        answer:
          "This generator does not track scans. Use a campaign URL on a site you manage if you need aggregate visit counts.",
      },
    ],
    relatedTools: ["utm-builder", "whatsapp-link-generator", "catalogue-maker"],
  },
  {
    ...defaults,
    category: "text",
    slug: "whatsapp-link-generator",
    component: "WhatsAppMaker",
    toolName: "WhatsApp Link Generator",
    h1: "WhatsApp Link Generator",
    primaryKeyword: "WhatsApp link generator",
    secondaryKeywords: [
      "wa.me link maker",
      "WhatsApp QR code",
      "click to chat",
      "prefilled WhatsApp message",
    ],
    metaTitle: "WhatsApp Link Generator with Prefilled Message & QR Code",
    metaDescription:
      "Create a wa.me click-to-chat link with an optional message. Copy the link, test it or download a QR code for packaging and catalogues.",
    intro:
      "A short enquiry prompt makes a link more useful. For example, put the product code in the message so your team can distinguish requests for a particular item from general enquiries. The number and message are visible to anyone who receives the link.",
    howToUse: [
      "Enter a WhatsApp-enabled business number with its international dialling code.",
      "Add an optional enquiry such as Please send a quotation for SKU 42.",
      "Test the link, confirm the recipient and copy it into your website or download the QR code.",
    ],
    faq: [
      {
        question: "Does opening the link send a message?",
        answer: "No. It opens a chat with the draft filled in. The visitor chooses whether to send it.",
      },
      {
        question: "Why does my link open the wrong chat?",
        answer:
          "Check the country code, remove the national trunk prefix where applicable and verify every digit. The generator checks the format only.",
      },
    ],
    relatedTools: ["qr-code-generator", "catalogue-maker", "url-encoder", "word-counter"],
  },
];
