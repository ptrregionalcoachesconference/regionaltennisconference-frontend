"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { upcomingEdition } from "@/data/editions";
const Speakers = () => {
  const [expandedSpeaker, setExpandedSpeaker] = useState<number | null>(null);
  const [hoveredSpeaker, setHoveredSpeaker] = useState<number | null>(null);
  const isCardHovered = (speakerId: number, hoveredId: number | null) =>
    hoveredId === speakerId;
  const speakers = (upcomingEdition?.speakers ?? []).map((s, i) => ({
    ...s,
    id: i + 1,
    title: s.role,
    details: s.details ?? s.bio ?? "",
    expertise: s.specialties ?? [],
    sessions: s.sessions ?? [],
  }));
  return (
    <div className="py-20" id="speakers">
      <div className="px-6 mx-auto max-w-7xl">
        <div className="text-center space-y-6">
          <h1 className="text-3xl md:text-5xl text-black italic">
            Featured Speakers {upcomingEdition?.year}
          </h1>
          <p className="text-base sm:text-sm md:text-lg">
            Discover our world-class speakers and their expertise
          </p>
        </div>

        {/* speakers section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5 ">
          {speakers.map((speaker) => (
            <div key={speaker.id} className="h-fit ">
              <div
                className={`relative border rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-500 ease-out cursor-pointer ${
                  isCardHovered(speaker.id, hoveredSpeaker)
                    ? "border-[#40A700] shadow-2xl shadow-[#40A700]/20 -translate-y-2"
                    : "border-border"
                }`}
                onClick={() =>
                  setExpandedSpeaker(
                    expandedSpeaker === speaker.id ? null : speaker.id,
                  )
                }
                onMouseEnter={() => setHoveredSpeaker(speaker.id)}
                onMouseLeave={() => setHoveredSpeaker(null)}
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={`${speaker.undisclosed ? "/Sil.jpg" : speaker.image}`}
                    alt={speaker.name}
                    width={500}
                    height={500}
                    className={`w-full h-full  object-cover object-top transition-transform duration-500 ease-out ${
                      isCardHovered(speaker.id, hoveredSpeaker)
                        ? "scale-110"
                        : "scale-100"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 transition-all duration-500 ${
                      isCardHovered(speaker.id, hoveredSpeaker)
                        ? "bg-gradient-to-b from-black/20 via-black/40 to-black/70"
                        : "bg-gradient-to-b from-transparent via-transparent to-black/60"
                    }`}
                  />
                </div>

                {/* container */}
                <div className="flex-1 p-6 flex flex-col">
                  <h3
                    className={`text-xl font-bold mb-1 transition-colors duration-300 ${
                      speaker.undisclosed ? "text-red-500" : ""
                    } ${
                      isCardHovered(speaker.id, hoveredSpeaker)
                        ? "text-[#40A700]"
                        : "text-black"
                    }`}
                  >
                    {`${speaker.undisclosed ? "Undisclosed" : speaker.name}`}
                  </h3>
                  <p
                    className={`font-semibold mb-3 ${
                      speaker.undisclosed ? "text-gray-700" : "text-[#40A700]"
                    } `}
                  >
                    {`${
                      speaker.undisclosed
                        ? "To be revealed Soon"
                        : speaker.title
                    }`}
                  </p>
                  <p
                    className={`text-sm leading-relaxed flex-1 mb-4 transition-colors duration-300 ${
                      isCardHovered(speaker.id, hoveredSpeaker)
                        ? "text-black/70"
                        : "text-gray-700"
                    }`}
                  >
                    {`${speaker.undisclosed ? "Check back soon" : speaker.bio}`}
                  </p>
                  <div
                    className={`rounded-full h-1 bg-[#40A700] transition-all duration-500 ${
                      isCardHovered(speaker.id, hoveredSpeaker) ? "w-12" : "w-0"
                    }`}
                  />
                  <div className="flex justify-between mt-4 pt-2 border-t border-border/30 items-center">
                    <Button
                      className="bg-transparent border-gray-300 inline-flex items-center gap-2 text-black font-semibold text-sm hover:text-[#40A700] hover:bg-transparent transition-colors duration-300 cursor-pointer"
                      onClick={() =>
                        setExpandedSpeaker(
                          expandedSpeaker === speaker.id ? null : speaker.id,
                        )
                      }
                    >
                      {expandedSpeaker === speaker.id ? "Hide" : "View"}
                      Details{" "}
                      <svg
                        className={`w-4 h-4 transition-transform duration-300 ${
                          expandedSpeaker === speaker.id ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </svg>
                    </Button>
                    <span className="text-xs text-gray-600">
                      Click for more
                    </span>
                  </div>
                </div>
                {/* dropdown content */}
                <div
                  className={`border-t border-border overflow-hidden transition-all duration-500 ease-out ${
                    expandedSpeaker === speaker.id
                      ? "max-h-[500px] opacity-100 p-6"
                      : "max-h-0 opacity-0 p-0"
                  }`}
                >
                  <div className="space-y-4">
                    <div>
                      <p className="text-lg font-semibold">More Details</p>
                      <p className="text-sm leading-relaxed text-gray-700">
                        {`${
                          speaker.undisclosed ? "Coming Soon" : speaker.details
                        }`}
                      </p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold">Expertise</p>
                      <div className="flex flex-wrap gap-2">
                        {speaker.expertise.map((exp, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-[#71E529]/20 rounded-full text-sm font-semibold"
                          >
                            {`${speaker.undisclosed ? "Coming Soon" : exp}`}
                          </span>
                        ))}
                      </div>
                    </div>
                    {speaker.sessions.length > 0 && (
                    <div>
                      <p className="text-lg font-semibold">Sessions</p>
                      <ul className="space-y-1">
                        {speaker.sessions.map((session, i) => (
                          <li
                            key={i}
                            className="flex items-center text-sm gap-2"
                          >
                            <p
                              className={`${
                                speaker.undisclosed
                                  ? ""
                                  : "rounded-full bg-[#40A700] w-2 h-2"
                              }`}
                            />
                            <p className="text-sm">{`${
                              speaker.undisclosed ? "Check back" : session
                            }`}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Speakers;