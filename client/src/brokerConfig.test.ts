import { describe, expect, it } from "vitest";
import { brokerConfig, brokers } from "./brokerConfig";
import { testimonials } from "./pages/Home";

describe("Dallas broker image assets", () => {
  it("uses project-local paths for the hero and broker headshot", () => {
    expect(brokerConfig.heroImage).toBe("/assets/dallas-blue-hour.webp");
    expect(brokerConfig.brokerPhoto).toBe("/assets/toby-barker.webp");
    expect(brokers[1].photo).toBe("/assets/lori-lovelace.webp");
  });

  it("uses team wording for the same owners and shares the About quote", () => {
    expect(testimonials.map(t => t.author)).toEqual(["Joey G.", "Ann G.", "Richard and Darby P."]);
    expect(brokerConfig.testimonial.quote).toBe(testimonials[0].quote);
    testimonials.forEach(({ quote }) => {
      expect(quote).toContain("ProPlus Business Alliance");
      expect(quote).toContain("ProPlus team");
      expect(quote).not.toContain("Toby");
    });
  });

  it("uses project-local paths for all three reference images", () => {
    expect(testimonials.map(({ image }) => image)).toEqual([
      "/assets/sell-reference.jpg",
      "/assets/buy-reference.jpg",
      "/assets/market-reference.jpg",
    ]);
  });
});
