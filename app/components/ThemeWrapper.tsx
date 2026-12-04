"use client";

import { useAppSelector } from "../../lib/hooks";

// ThemeWrapper applies the theme (dark or light) that is selected
// in the global store to the whole app.

export default function ThemeWrapper({
  children
}: {
  children: React.ReactNode;
}) {
  const mode = useAppSelector((state) => state.theme.mode);

  let classes = "min-h-screen flex flex-col ";
  if (mode === "dark") {
    classes += "bg-[#141414] text-white";
  } else {
    classes += "bg-gray-100 text-gray-900";
  }

  return <div className={classes}>{children}</div>;
}
