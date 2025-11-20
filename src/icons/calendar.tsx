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
      d="M13.333 1.667V5M6.667 1.667V5M2.5 7.5h15"
      stroke={props?.color ?? textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M15.833 3.333H4.167C3.246 3.333 2.5 4.08 2.5 5v10.834c0 .92.746 1.666 1.667 1.666h11.666c.921 0 1.667-.746 1.667-1.666V5c0-.92-.746-1.667-1.667-1.667Z"
      stroke={props?.color ?? textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.01 10.608a.208.208 0 1 0 .002.416.208.208 0 0 0-.001-.416M14.177 10.608a.208.208 0 1 0 .002.417.208.208 0 0 0-.002-.417M5.844 13.941a.208.208 0 1 0 .002.416.208.208 0 0 0-.002-.416M10.01 13.941a.208.208 0 1 0 .002.416.208.208 0 0 0-.001-.416"
      stroke={props?.color ?? textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
