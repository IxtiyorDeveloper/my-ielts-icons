import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { textColors } from "../styles/theme";

const MarksSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3.33 4.164v11.672c0 .92.747 1.667 1.668 1.667h10.004c.921 0 1.667-.746 1.667-1.667V7.499c0-.92-.746-1.667-1.667-1.667H4.998c-.92 0-1.667-.747-1.667-1.668v0c0-.92.746-1.667 1.667-1.667h10.838"
      stroke={props.color || textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 5.832V10l-1.667-.834L6.666 10V5.832"
      stroke={props.color || textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default MarksSvg;
