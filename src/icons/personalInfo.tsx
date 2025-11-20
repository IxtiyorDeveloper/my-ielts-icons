import * as React from "react";
import { IIconProps } from "../types";
import { bgColors } from "../styles/theme";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || bgColors.dark}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M11.666 4.167H15c.92 0 1.666.746 1.666 1.667v10.833c0 .92-.745 1.667-1.666 1.667H5c-.921 0-1.667-.746-1.667-1.667V5.834c0-.921.746-1.667 1.667-1.667h3.333"
    />
    <path
      stroke={props.color || bgColors.dark}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M11.326 8.882a1.875 1.875 0 1 1-2.651 2.652 1.875 1.875 0 0 1 2.65-2.652M12.996 15.834a2.643 2.643 0 0 0-.66-.962v0a2.644 2.644 0 0 0-1.798-.705H9.461c-.666 0-1.308.252-1.797.705v0a2.64 2.64 0 0 0-.66.962"
    />
    <path
      stroke={props.color || bgColors.dark}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10.833 5.834H9.166A.834.834 0 0 1 8.333 5V2.5c0-.46.373-.833.833-.833h1.667c.46 0 .833.373.833.833V5c0 .46-.373.834-.833.834Z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgComponent;
