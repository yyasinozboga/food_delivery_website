import * as React from "react";
import type { SVGProps } from "react";
const MinusSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg
    stroke="currentColor"
    fill="none"
    strokeWidth={2}
    viewBox="0 0 24 24"
    strokeLinecap="round"
    strokeLinejoin="round"
    height="1em"
    width="1em"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <line x1={5} y1={12} x2={19} y2={12} />
  </svg>
);
export default MinusSvg;
