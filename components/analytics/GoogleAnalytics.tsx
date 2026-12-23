export default function GoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-ES26NF72G4";
  if (!/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <script
        id="ga4-init"
        dangerouslySetInnerHTML={{
          __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}');
        `,
        }}
      />
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
    </>
  );
}
