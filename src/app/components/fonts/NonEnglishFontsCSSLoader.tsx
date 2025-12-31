import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { getAllFontFamiliesToLoad } from "components/fonts/lib";

const FontsZhCSR = dynamic(() => import("components/fonts/FontsZh"), {
  ssr: false,
});

const FontsKoCSR = dynamic(() => import("components/fonts/FontsKo"), {
  ssr: false,
});

/**
 * Empty component to lazy load non-english fonts CSS conditionally
 *
 * Reference: https://prawira.medium.com/react-conditional-import-conditional-css-import-110cc58e0da6
 */
export const NonEnglishFontsCSSLazyLoader = () => {
  const [shouldLoadFontsZh, setShouldLoadFontsZh] = useState(false);
  const [shouldLoadFontsKo, setShouldLoadFontsKo] = useState(false);

  useEffect(() => {
    const fonts = getAllFontFamiliesToLoad();
    if (fonts.includes("NotoSansSC")) {
      setShouldLoadFontsZh(true);
    }
    if (fonts.includes("NotoSansKR")) {
      setShouldLoadFontsKo(true);
    }
  }, []);

  return (
    <>
      {shouldLoadFontsZh && <FontsZhCSR />}
      {shouldLoadFontsKo && <FontsKoCSR />}
    </>
  );
};
