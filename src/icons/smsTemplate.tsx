import * as React from "react";
import { IIconProps } from "types";

const SmsTemplateSvg = (props: IIconProps) => (
  <svg
    width={props.width || 14}
    height={props.width || 14}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 14 14"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M1.75 3.967v0c0 .35.175.642.467.875l3.5 2.392a2.384 2.384 0 0 0 2.625 0l3.5-2.334c.233-.291.408-.583.408-.933v0c0-.583-.467-1.05-1.05-1.05H2.8c-.583 0-1.05.467-1.05 1.05Z"
      stroke={props.color || "#323232"}
      strokeWidth={1.05}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1.75 4.083v5.833a1.17 1.17 0 0 0 1.167 1.167h8.166a1.17 1.17 0 0 0 1.167-1.167V4.083M2.094 10.74l3.555-3.554M8.375 7.21l3.53 3.53"
      stroke={props.color || "#323232"}
      strokeWidth={1.05}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SmsTemplateSvg;
