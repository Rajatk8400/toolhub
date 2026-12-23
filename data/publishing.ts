import type { GuideRecord } from "@/types/guide";

function guide(
  slug: string,
  title: string,
  description: string,
  intro: string,
  sections: string[][],
  faq: string[][],
  relatedTools: string[],
  relatedGuides: string[],
  comparison?: string[][],
): GuideRecord {
  return {
    slug,
    category: "image",
    title,
    h1: title,
    metaTitle: title,
    metaDescription: description,
    intro,
    sections: sections.map(([heading, content]) => ({ heading, content })),
    faq: faq.map(([question, answer]) => ({ question, answer })),
    relatedTools,
    relatedGuides,
    comparison,
    indexable: true,
    lastUpdated: "2026-12-23",
    author: "ToolArena Editorial",
  };
}
export const publishing: GuideRecord[] = [
  guide(
    "how-to-make-a-product-catalogue",
    "How to Make a Product Catalogue PDF for Buyers",
    "Build a wholesale catalogue with product photos, SKU codes, order quantities and a clear enquiry method. Includes a worked example and a sharing checklist.",
    "A useful wholesale catalogue lets someone forward a single page to their purchasing team and still identify the supplier, product and order unit. Here is a practical workflow for a small exporter with a range of cotton bags.",
    [
      [
        "1. Prepare a product list before opening the editor",
        "Give every variation its own code. For example, use CT-01-NAT for a natural tote and CT-01-BLK for the black version. Name the corresponding photo files with those codes. Keep product dimensions separate from carton dimensions so a buyer can compare sizes without guessing.",
      ],
      [
        "2. Build a reference page",
        "In Product Catalogue Maker, choose A4 and replace the sample brand and contact line. Add your logo, switch to Classic and upload the first image. Try the title Everyday cotton tote. Put CT-01-NAT in the SKU field and use the description for 280 gsm cotton, 38 × 42 cm, 60 cm handles, 20 pieces per carton. These are example specifications.",
      ],
      [
        "3. Show the unit behind the price",
        "An example price line is ₹180 per piece · MOQ 100 pieces. If pricing depends on volume or destination, write Quote on request and state the minimum quantity. Specify the currency and explain any exclusions in the description. Never let buyers infer a per-piece price from a carton price.",
      ],
      [
        "4. Repeat the layout and check photos",
        "Duplicate the reference page, replace the image and change all product-specific fields. Use the same camera angle for comparable goods. Zoom out for tall products or choose Split. Check the page numbers after reordering and remove both unused sample pages and sample contact details.",
      ],
      [
        "5. Test the final PDF on a phone",
        "Save a browser draft and download the PDF. Open the first and last pages on a second device. Check small text, price symbols and the edges of every product. PDF pages are flattened artwork, so include the clickable enquiry link separately in your email. Use a versioned filename such as bags-dec-2026.pdf.",
      ],
    ],
    [
      [
        "How many items should I put on a page?",
        "This editor highlights one product per page. Keep related variants together and make a separate PDF for each range when a project reaches 24 pages.",
      ],
    ],
    ["catalogue-maker", "image-resizer", "whatsapp-link-generator", "merge-pdf"],
    ["catalogue-vs-brochure", "pdf-vs-png", "how-to-create-a-whatsapp-qr-code"],
  ),
  guide(
    "how-to-make-an-instagram-carousel",
    "How to Make an Instagram Carousel from Product Photos",
    "Plan a five-slide product story, frame images consistently and export numbered PNG slides for Instagram or a single LinkedIn PDF.",
    "A carousel can answer the questions a customer would normally ask in a shop. Use one product throughout and let each slide answer a different question. The example below turns a tote bag listing into a five-slide post.",
    [
      [
        "1. Write a five-slide outline",
        "Open with What fits inside our everyday tote? Follow with a full bag photograph, a size reference, a detail of the stitching and a final ordering prompt. Write the five headlines first. If two slides say the same thing, replace one with a useful detail such as care instructions.",
      ],
      [
        "2. Choose one canvas shape",
        "Open the Carousel Maker. Set 4:5 portrait for 1080 × 1350 artwork or choose square for 1080 × 1080. Changing format changes every page, so make that choice before adjusting individual photo crops. Keep the most important detail close to the centre.",
      ],
      [
        "3. Create a visual rhythm",
        "Choose Poster for the opening question and Classic for the product view. Use Split for a close-up beside a short specification. Repeat one accent colour and keep your account handle in the footer. Check how the cover reads when the preview is about the width of a phone.",
      ],
      [
        "4. Make the final action specific",
        "Use the last slide for a single action such as Message CT-01 for the colour chart. Keep the product code identical to your catalogue. Replace the sample account handle and remove extra pages before exporting.",
      ],
      [
        "5. Export and review in order",
        "Download All PNGs and extract the ZIP. Select 01.png, 02.png and the remaining files in numerical order. Review the publishing app’s crop preview before posting. For a document-style post, use the multipage PDF instead. Include key information in the caption for readers who cannot see the artwork.",
      ],
    ],
    [
      [
        "Why has my headline become smaller?",
        "The editor fits text to the chosen layout. Shorten the heading, move details into the description or split the message across two slides.",
      ],
    ],
    ["carousel-maker", "social-media-image-resizer", "image-compressor"],
    ["pdf-vs-png", "jpg-vs-png"],
  ),
  guide(
    "how-to-create-a-whatsapp-qr-code",
    "How to Create a WhatsApp QR Code for Product Enquiries",
    "Create a click-to-chat QR code for a catalogue or counter display. Check the destination, test a prefilled SKU and prepare a print proof.",
    "A buyer at a trade show may photograph several stands in a few minutes. A product-specific QR code gives them a ready-made enquiry that identifies the item when they return to the chat.",
    [
      [
        "1. Choose a public business number",
        "Use a number your team monitors and is authorised to publish. Enter it with the international country code in WhatsApp Link Generator. Check the digits against your business profile. A valid-looking number can still belong to another recipient.",
      ],
      [
        "2. Write the message from the buyer’s perspective",
        "Try Please share the MOQ and price for CT-01 in natural cotton. The buyer can edit this before sending. Avoid adding a customer name, personal order details or private pricing. Anyone who scans the code can read the prefilled message.",
      ],
      [
        "3. Test the link before saving the QR",
        "Open Test link and check the chat name and draft on a phone. Test a message with spaces and punctuation. The link should open a draft, not send it. If your team changes numbers later, a printed static code will still point to the old one.",
      ],
      [
        "4. Print a proof and scan it",
        "Download the QR PNG and preserve the clear white margin. Print it at the intended size on the final material. Scan from a few angles and under the lighting you expect at the event. Put a readable phone number beside it so a failed scan does not lose the enquiry.",
      ],
      [
        "5. Share a link alongside mobile artwork",
        "A customer viewing the catalogue on their own phone may find a QR code inconvenient. Include the wa.me link directly in your email or message. Keep a copy of the final link with the matching product code for later reprints.",
      ],
    ],
    [
      [
        "Can I use one code for all products?",
        "Yes. Use a general enquiry prompt for the range. Separate codes save typing when you need the exact SKU in the initial message.",
      ],
    ],
    ["whatsapp-link-generator", "qr-code-generator", "catalogue-maker"],
    ["how-to-make-a-product-catalogue"],
  ),
  guide(
    "catalogue-vs-brochure",
    "Catalogue vs Brochure: Which Should You Send?",
    "Compare a product catalogue with a sales brochure by audience, detail, layout and next action. Choose the right file for a buyer enquiry.",
    "A distributor asking for pack sizes has a different question from a first-time exhibition visitor. Choose the format by the decision the reader needs to make.",
    [
      [
        "When a catalogue works better",
        "Send a structured catalogue when readers need to identify a variant, compare quantities or request a quote. Keep the same field order on every page. An apparel supplier might repeat fabric composition, size range, available shades, pack quantity and style code.",
      ],
      [
        "When a brochure works better",
        "A short brochure helps introduce a new range. Use one cover image, a clear benefit, a small selection of examples and a contact page. Avoid filling the introduction with every available SKU. The goal is to help someone decide whether to ask for the full range.",
      ],
      [
        "A practical two-file workflow",
        "Create a three-page overview using the Poster layout and export it separately. Follow up with a detailed catalogue for interested buyers. Give the files different names and dates so a sales representative can identify the current version in a shared folder.",
      ],
    ],
    [
      [
        "Can I use the same photographs?",
        "Yes. Use a contextual photograph in the introduction and a consistent product crop on the matching catalogue page.",
      ],
    ],
    ["catalogue-maker", "carousel-maker"],
    ["how-to-make-a-product-catalogue"],
    [
      ["Decision", "Catalogue", "Brochure"],
      ["Best for", "Comparing products", "Introducing a range"],
      ["Key details", "SKU, dimensions, MOQ", "Benefits, examples, contact"],
      ["Next step", "Request a quote", "Explore the range"],
    ],
  ),
  guide(
    "pdf-vs-png",
    "PDF vs PNG for Carousels and Product Catalogues",
    "Compare page order, sharing, text and print considerations for PDF documents and PNG slides before exporting your designs.",
    "Choose the format by destination. A purchasing manager may want a single attachment, while a social media editor may need separate pictures that can be rearranged.",
    [
      [
        "Choose PDF to preserve a sequence",
        "A multipage PDF keeps the cover, product details and contact page in the same order. Use it for a sales attachment or a document post. ToolArena exports flattened design pages. Send important URLs alongside the attachment because the text in this PDF is part of an image.",
      ],
      [
        "Choose PNG for individual posts",
        "PNG works well for slide graphics with text and sharp edges. Export a ZIP, extract it and select individual images. The ZIP is a container for transfer, not a post format. Use Page PNG when you need only a cover thumbnail.",
      ],
      [
        "Check quality instead of assuming a winner",
        "A PDF can contain raster images, vector graphics or both. Converting a small PNG into a PDF cannot restore missing detail. For a large print run, check a physical proof and confirm resolution and bleed requirements with the printer.",
      ],
    ],
    [
      [
        "Which download is smaller?",
        "It depends on the images and compression. Export both, compare file sizes and inspect the smallest text before sending.",
      ],
    ],
    ["carousel-maker", "catalogue-maker", "jpg-to-pdf"],
    ["how-to-make-an-instagram-carousel", "jpg-vs-png"],
    [
      ["Feature", "PDF", "PNG"],
      ["Pages", "One or more", "One image per file"],
      ["Best use", "Document sharing", "Image posts"],
      ["Editing here", "Use saved draft", "Use saved draft"],
    ],
  ),
  guide(
    "jpg-vs-png",
    "JPG vs PNG: Which Is Better for Product Images?",
    "Compare JPG and PNG for product photos, transparent logos and text graphics. Learn how to check quality and avoid needless conversion.",
    "Use the original artwork as your starting point. A photograph of woven fabric and a transparent brand mark place different demands on an image format.",
    [
      [
        "Photographs with fine detail",
        "JPG is often smaller for photographs with continuous tones. Export a copy and inspect fine patterns, seams and shadows at full size. If the edges look blocky, increase quality or scale down once from the original.",
      ],
      [
        "Logos and transparent cutouts",
        "PNG supports transparent pixels and lossless compression. Keep a transparent logo as PNG if it must sit on several background colours. JPG has no transparency, so decide on a background before flattening a cutout.",
      ],
      [
        "Try a fair comparison",
        "Resize both exports to the same dimensions and compare bytes and visible detail. Converting an already compressed JPG into PNG preserves the existing artefacts. Return to the source photograph if you need to recover quality.",
      ],
    ],
    [
      [
        "Is PNG always larger?",
        "No. A flat graphic with very few colours can compress well as PNG. Compare actual exports at equal dimensions.",
      ],
    ],
    ["png-to-jpg", "jpg-to-png", "image-compressor"],
    ["how-to-convert-jpg-to-png", "pdf-vs-png"],
    [
      ["Use", "JPG", "PNG"],
      ["Camera photos", "Often compact", "Often larger"],
      ["Transparency", "No", "Yes"],
      ["Repeated editing", "Avoid repeated lossy saves", "Lossless pixel storage"],
    ],
  ),
];
