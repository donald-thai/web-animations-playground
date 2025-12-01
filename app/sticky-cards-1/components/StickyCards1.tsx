"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CSSRulePlugin from "gsap/CSSRulePlugin";
import { useGSAP } from "@gsap/react";
import './stickycards.css'

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(CSSRulePlugin);

const StickyCards1 = () => {
  const stickyCardsData = [
    {
      index: 1,
      title: "title 1",
    },
    {
      index: 2,
      title: "title 2",
    },
    {
      index: 3,
      title: "title 3",
    },
    {
      index: 4,
      title: "title 4",
    },
  ];

  const container = useRef(null);

  useGSAP(
    () => {
      const stickyCards = document.querySelectorAll(".sticky-card");
      const cardPsuedoElementRule = CSSRulePlugin.getRule(".sticky-card:after");
      stickyCards.forEach((card, index) => {
        if (index < stickyCards.length - 1) {
          ScrollTrigger.create({
            trigger: card,
            start: "top top",
            endTrigger: stickyCards[stickyCards.length - 1],
            end: "top top",
            pin: true,
            pinSpacing: false,
          });
        }

        if (index < stickyCards.length - 1) {
          ScrollTrigger.create({
            trigger: stickyCards[index + 1],
            start: "top bottom",
            end: "top top",
            onUpdate: (self) => {
              const progress = self.progress;
              const scale = 1 - progress * 0.25;
              const rotation = (index % 2 == 0 ? 5 : -5) * progress;
              const afterOpacity = progress;

              gsap.set(card, {
                scale: scale,
                rotation: rotation,
                "--after-opacity": afterOpacity
              });
            },
          });
        }
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="relative w-full h-full bg-black">
      {stickyCardsData.map((cardData, index) => (
        <div
          key={index}
          className="sticky-card px-10 relative w-full h-[100svh] bg-red-100 text-black flex gap-6 will-change-transform after:content-[''] after:absolute after:inset-0 after:bg-gray-400 after:pointer-events-none after:z-10"
        >
          <div>
            <h1>{cardData.index}</h1>
          </div>

          <div>
            <h1>{cardData.title}</h1>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StickyCards1;
