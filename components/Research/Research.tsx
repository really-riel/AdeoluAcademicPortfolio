"use client";

import React, { useState } from "react";
import SectionHeading from "../Helper/SectionHeading";
import { Download, ExternalLink, ChevronDown } from "lucide-react";
import { researchWorks, publications } from "@/data";
import type { Publication, PublicationStatus } from "@/data";
import { GoDotFill } from "react-icons/go";
import PhotoCarousel from "../Helper/PhotoCarousel";
import Image from "next/image";
import { FaChevronRight } from "react-icons/fa6";

const ME = "Adeolu Adeyinka";
const COLLAPSED_COUNT = 3; // authors shown before "Show all"
const COLLAPSE_ABOVE = 6; // only collapse lists longer than this

const STATUS: Record<PublicationStatus, { label: string; className: string }> =
  {
    published: {
      label: "Published",
      className:
        "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    },
    "under-review": {
      label: "Under review",
      className:
        "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    },
  };

// Renders "FeS2" with a proper subscript 2.
const renderTitle = (title: string) => {
  const parts = title.split("FeS2");
  return parts.map((part, i) => (
    <React.Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <>
          FeS<sub>2</sub>
        </>
      )}
    </React.Fragment>
  ));
};

const Author = ({
  name,
  corresponding,
}: {
  name: string;
  corresponding: string;
}) => (
  <span
    className={
      name === ME ? "font-semibold text-blue-900 dark:text-blue-300" : ""
    }
  >
    {name}
    {name === corresponding && "*"}
  </span>
);

const PublicationCard = ({ pub }: { pub: Publication }) => {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS[pub.status];

  const canCollapse = pub.authors.length > COLLAPSE_ABOVE;
  const myIndex = pub.authors.indexOf(ME);

  // Collapsed view: first few authors, then "…" and me if I'm further down the list.
  let visible = pub.authors.map((name, index) => ({ name, index }));
  let showGap = false;
  if (canCollapse && !expanded) {
    visible = visible.filter(
      ({ index }) => index < COLLAPSED_COUNT || index === myIndex,
    );
    showGap = myIndex >= COLLAPSED_COUNT;
  }
  const hiddenCount = pub.authors.length - visible.length;

  return (
    <li className="border-b-4 last:border-b-0 pb-6">
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <h2 className="text-sm md:text-xl font-bold leading-snug">
          {renderTitle(pub.title)}
        </h2>
        <span
          className={`self-start shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
        >
          {status.label}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        {visible.map(({ name, index }, i) => (
          <React.Fragment key={name}>
            {showGap && i === visible.length - 1 && <span>… </span>}
            <Author name={name} corresponding={pub.corresponding} />
            {i < visible.length - 1 && ", "}
          </React.Fragment>
        ))}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {canCollapse && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-900 hover:underline dark:text-blue-300"
          >
            {expanded
              ? "Show fewer authors"
              : `Show all ${pub.authors.length} authors`}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        )}

        {pub.link && (
          <a
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-blue-950 px-4 py-2 text-sm font-bold text-white transition-all hover:bg-blue-800"
          >
            <ExternalLink className="h-4 w-4" />
            Read paper
          </a>
        )}
      </div>
    </li>
  );
};

const Research = () => {
  return (
    <section className="py-20 px-5">
      {/* Publications come first */}
      <SectionHeading title_1="Research" title_2="Publications" />

      <ul className="relative flex flex-col gap-4 max-w-4xl mx-auto">
        {publications.map((pub) => (
          <PublicationCard key={pub.id} pub={pub} />
        ))}
      </ul>

      {/* Undergraduate research project */}
      <div className="mt-20">
        <SectionHeading title_1="Research" title_2="Experience" />
      </div>

      <ul className="relative flex flex-col gap-4 max-w-4xl mx-auto ">
        {researchWorks.map((work, index) => (
          <li key={index} className="border-b-4  last:border-b-0 pb-6">
            {/* Content */}
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h2 className="text-sm md:text-xl font-bold">{work.title}</h2>
                {work.period && (
                  <span className="italic text-sm text-gray-500">
                    {work.period}
                  </span>
                )}
              </div>

              {work.description && (
                <div className="mt-3">
                  <h3 className="mb-2  text-sm md:text-xl">
                    <span className=" font-semibold">Supervisor: </span>
                    Prof. M.A Waheed
                  </h3>
                  <h3 className="font-semibold text-sm md:text-xl">
                    Abstract:
                  </h3>
                  <p className="mt-2 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {work.description}
                  </p>
                </div>
              )}
            </div>

            {work.images && (
              <div className="">
                <PhotoCarousel gallery={work.images} type={"research"} />
                {/* <a
                  download
                  href={work.download}
                  className={`mt-4  items-center gap-2 px-6 py-3 bg-blue-950 text-white font-bold rounded-md transition-all hover:bg-blue-800 ml-1 ${work.download === "" ? "hidden" : "inline-flex"}`}
                >
                  <Download className="w-4 h-4" />
                  Paper
                </a> */}

                {/* Help me */}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Research;
