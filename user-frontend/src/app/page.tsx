import { HomeGuide } from "@/components/home-guide";
import { ScrollStory } from "@/components/scroll-story";
import Link from "next/link";
import {
  ArrowUpRight,
  Cross,
  Bike,
  Store,
  MessageCircle,
  Search,
} from "lucide-react";
import { Categories } from "@/components/categories";
import { shop } from "@/lib/shop";

const services = [
  {
    Icon: MessageCircle,
    title: "WhatsApp orders",
    href: "/order",
    detail: "Send a medicine list or a prescription photo.",
  },
  {
    Icon: Bike,
    title: "Local delivery",
    href: "/near-me",
    detail: "Check delivery options for your neighbourhood.",
  },
  {
    Icon: Store,
    title: "Store pickup",
    href: "/visit",
    detail: "Collect your order at the pharmacy counter.",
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
                Everyday medicines and wellness essentials from your local
                pharmacy.
              </p>
              <Link className="btn" href="/stock">
                Explore products <ArrowUpRight />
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
                  <b>Multivitamin</b>
                  <small>60 CAPSULES</small>
                </div>
              </div>
            </div>
            <Link href="/search" className="seal">
              <Search />
              Find a medicine <ArrowUpRight />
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
            <span>From your list to your doorstep.</span>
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
                Choose a category below to ask about availability.
              </p>
              <Link className="link" href="/search">
                Find a medicine <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="landing" aria-hidden="true" />
          </div>
          <Categories />
        </section>
      </ScrollStory>
      <HomeGuide />
      <section className="cta">
        <h2>Looking for a medicine?</h2>
        <Link href="/search" className="btn">
          Search medicines <Search />
        </Link>
      </section>
    </>
  );
}
