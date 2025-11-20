import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { textColors } from "../styles/theme";

const ExamSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.334 7.5h1.076c.388 0 .77.09 1.118.264l.545.272c.39.195.72.488.962.85l1.299 1.947M13.333 15.69v.143c0 .69-.56 1.25-1.25 1.25H2.917c-.69 0-1.25-.56-1.25-1.25V3.75c0-.69.56-1.25 1.25-1.25h9.166c.69 0 1.25.56 1.25 1.25v7.5"
      stroke={props.color || textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m16.666 17.5-3.902-2.119a3.333 3.333 0 0 1-1.144-1.023l-2.225-3.19A1.273 1.273 0 0 1 9.54 9.54v0a1.273 1.273 0 0 1 1.8 0l1.712 1.71h1.115M4.167 11.667h1.666M4.167 14.167H7.5M4.402 7.667h2.854M7.5 8.333 6.3 5h-.933l-1.2 3.333"
      stroke={props.color || textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ExamSvg;
