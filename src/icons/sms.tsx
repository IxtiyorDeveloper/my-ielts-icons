import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { textColors } from "../styles/theme";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    viewBox="0 0 20 20"
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M10.147 8.603a.208.208 0 1 1-.294.294.208.208 0 0 1 .294-.294M6.397 8.603a.208.208 0 1 1-.294.294.208.208 0 0 1 .294-.294M13.897 8.603a.208.208 0 1 1-.294.294.208.208 0 0 1 .294-.294"
      stroke={props?.color ?? textColors.blueGray}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M2.5 13.338V4.167c0-.46.373-.834.833-.834h13.334c.46 0 .833.374.833.834v12.5l-4.924-2.45-9.247-.046a.834.834 0 0 1-.829-.833Z"
      stroke={props?.color ?? textColors.blueGray}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
