"use client";

import { useMemo, useState } from "react";
import { countries, countryFlag, findCountry, findCountryByDialCode } from "@/lib/countries";

const DEFAULT_ISO2 = "KE";

function parseValue(value: string) {
  const digits = value.replace(/[^\d]/g, "");
  if (!digits) return { iso2: DEFAULT_ISO2, number: "" };

  const match = findCountryByDialCode(digits);
  if (!match) return { iso2: DEFAULT_ISO2, number: digits };

  return { iso2: match.iso2, number: digits.slice(match.dialCode.length) };
}

export default function CountryPhoneInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const parsed = useMemo(() => parseValue(value), [value]);
  const [iso2, setIso2] = useState(parsed.iso2);

  const country = findCountry(iso2) ?? findCountry(DEFAULT_ISO2)!;

  function emit(nextIso2: string, nextNumber: string) {
    const trimmed = nextNumber.trim();
    if (!trimmed) {
      onChange("");
      return;
    }
    const dialCode = findCountry(nextIso2)?.dialCode ?? country.dialCode;
    onChange(`+${dialCode} ${trimmed}`);
  }

  return (
    <div className="flex gap-2">
      <select
        value={iso2}
        onChange={(event) => {
          setIso2(event.target.value);
          emit(event.target.value, parsed.number);
        }}
        aria-label="Country code"
        className="w-[110px] shrink-0 rounded-md border border-border bg-card px-2 py-2 outline-none focus:border-brand"
      >
        {countries.map((c) => (
          <option key={c.iso2} value={c.iso2}>
            {countryFlag(c.iso2)} +{c.dialCode}
          </option>
        ))}
      </select>
      <input
        type="tel"
        inputMode="tel"
        placeholder={placeholder}
        value={parsed.number}
        onChange={(event) => emit(iso2, event.target.value)}
        className="w-full rounded-md border border-border bg-card px-3 py-2 outline-none focus:border-brand"
      />
    </div>
  );
}
