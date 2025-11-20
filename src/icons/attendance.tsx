import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { textColors } from "../styles/theme";

const AttendanceSvg: FC<IIconProps> = ({
  width = 20,
  height = 20,
  color = textColors.yourShadow,
}) => (
  <svg
    width={width}
    height={height}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.834 13.333h3.333M5.833 13.105l.766.69 1.543-1.388M10.834 9.167h3.333M5.833 8.938l.766.69L8.141 8.24"
      stroke={color}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M15.833 3.333H4.167C3.246 3.333 2.5 4.08 2.5 5v10.833c0 .921.746 1.667 1.667 1.667h11.666c.921 0 1.667-.746 1.667-1.667V5c0-.92-.746-1.667-1.667-1.667Z"
      stroke={color}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.333 2.5V5M10 2.5V5M6.667 2.5V5"
      stroke={color}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default AttendanceSvg;
