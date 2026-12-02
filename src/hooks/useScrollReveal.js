import { useRef } from "react";

export function useScrollReveal() {
  const ref = useRef(null);
  return [ref, true];
}
