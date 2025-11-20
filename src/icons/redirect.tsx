import * as React from "react";
import { IIconProps } from "types";

const SVGComponent = (props: IIconProps) => (
  <svg
    width={props.width || 11}
    height={props.height || 11}
    viewBox="0 0 11 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M7.33203 1.375H9.6237V3.66667"
      stroke={props.color ?? "#23262F"}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.41602 4.58333L9.62435 1.375"
      stroke={props.color ?? "#23262F"}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.70833 6.41797V8.70964C8.70833 9.21609 8.29813 9.6263 7.79167 9.6263H2.29167C1.78521 9.6263 1.375 9.21609 1.375 8.70964V3.20964C1.375 2.70318 1.78521 2.29297 2.29167 2.29297H4.58333"
      stroke={props.color ?? "#23262F"}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default SVGComponent;
