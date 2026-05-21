/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface AllergyChipsProps {
  allergens: string[];
}

export default function AllergyChips({ allergens }: AllergyChipsProps) {
  if (!allergens || allergens.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 pt-1">
      {allergens.map((allergen, i) => (
        <span
          key={`${allergen}-${i}`}
          className="bg-[#DDE8B2] text-[#4F6F00] text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[#6B7F1A]/10 transition-transform hover:scale-105"
        >
          {allergen}
        </span>
      ))}
    </div>
  );
}
