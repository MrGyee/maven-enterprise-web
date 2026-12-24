import { Header } from "@/components/layout/header";
import { TopContactBar } from "@/components/layout/top-contact-bar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatButton } from "@/components/layout/whatsapp-float-button";
import { StickyMobileCta } from "@/components/layout/sticky-mobile-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { CookieConsent } from "@/components/shared/cookie-consent";
import { CartProvider } from "@/lib/cart/cart-context";
import { getBusinessInfo, getLocalBusinessJsonLd } from "@/lib/data/business-info";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const businessInfo = await getBusinessInfo();
  const localBusinessJsonLd = await getLocalBusinessJsonLd();

  return (
    <CartProvider>
      <JsonLd data={localBusinessJsonLd} />
      <CookieConsent />
      <TopContactBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloatButton whatsappNumber={businessInfo.whatsappNumber} />
      <StickyMobileCta phoneNumber={businessInfo.phones[0]} whatsappNumber={businessInfo.whatsappNumber} />
    </CartProvider>
  );
}
