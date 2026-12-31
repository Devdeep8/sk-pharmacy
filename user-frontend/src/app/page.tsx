import { Records } from "@/components/records";
import { HomeGuide } from "@/components/home-guide";
import { ScrollStory } from "@/components/scroll-story";
import Link from "next/link";
import {
  ArrowUpRight,
  Cross,
  IdCard,
  Store,
  MessageCircle,
  Search,
} from "lucide-react";
import { Categories } from "@/components/categories";
import { shop } from "@/lib/shop";

const services = [
  {
    Icon: MessageCircle,
    title: "Stock enquiries",
    href: "/search",
    detail: "Ask about a medicine by name and strength.",
  },
  {
    Icon: IdCard,
    title: "Pharmacy details",
    href: "/pharmacy",
    detail: "View licence and pharmacist information.",
  },
  {
    Icon: Store,
    title: "Plan a visit",
    href: "/visit",
    detail: "Find the store address and opening hours.",
  },
];

export default function Home() {
  return (
    <>
      <ScrollStory>
        <section className="hero">
          <div className="shell">
            <h1>
              Feel good<span>Live well</span>
            </h1>
            <div className="intro">
              <p>
                Check weekly stock, meet your pharmacist and plan your visit.
              </p>
              <Link className="btn" href="/stock">
                Browse stock <ArrowUpRight />
              </Link>
            </div>
            <div className="product" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <div className="bottle">
                <div className="lid" />
                <div className="glass">
                  <Cross fill="currentColor" />
                  <strong>{shop.name}</strong>
                  <small>DAILY WELLNESS</small>
                  <b>Everyday care</b>
                  <small>UTTAR PRADESH</small>
                </div>
              </div>
            </div>
            <Link href="/pharmacy" className="seal">
              <IdCard />
              Pharmacy details <ArrowUpRight />
            </Link>
          </div>
        </section>
        <section className="shell care">
          <div className="care-stop" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <h2>
            Pharmacy care made simple.
            <br />
            <span>Start with what you need.</span>
          </h2>
          <div className="services">
            {services.map(({ Icon, title, href, detail }) => (
              <Link href={href} key={href}>
                <Icon />
                <h3>
                  {title} <ArrowUpRight size={18} />
                </h3>
                <p>{detail}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="shell range">
          <div className="range-heading">
            <div>
              <h2>Daily essentials</h2>
              <p className="lede">
                Select a category to filter the weekly stock list.
              </p>
              <Link className="link" href="/search">
                Ask about stock <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="landing" aria-hidden="true" />
          </div>
          <Categories />
        </section>
      </ScrollStory>
      <Records home />
      <HomeGuide />
      <section className="cta">
        <h2>Looking for a medicine?</h2>
        <Link href="/search" className="btn">
          Prepare an enquiry <Search />
        </Link>
      </section>
    </>
  );
}
