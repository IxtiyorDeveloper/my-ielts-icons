import * as React from "react";
import { IIconProps } from "types";

const LargeComingSvg = (props: IIconProps) => (
  <svg
    width={22}
    height={22}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 22 22"
    {...props}
  >
    <path
      d="M9.085 6.733H11l1.492-.91a.917.917 0 0 1 1.348.493l2.112 6.336 2.97 3.962a1.65 1.65 0 0 1-1.32 2.64H14a3.663 3.663 0 0 1-2.686-1.17l-7.832-8.43a2.751 2.751 0 0 1 .226-3.959l3.14-2.69a1.063 1.063 0 0 1 1.754.808v2.92H11M2.747 16.037h1.834M7.332 19.248H2.747"
      stroke={props.color || "#353945"}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.838 16.499h-4.607a2.734 2.734 0 0 1-2.012-.875L3.348 6.07M11.918 11.917l3.581-.62M11 9.617l3.727-.645"
      stroke={props.color || "#353945"}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default LargeComingSvg;
