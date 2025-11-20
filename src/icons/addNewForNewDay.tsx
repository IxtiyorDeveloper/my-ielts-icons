import * as React from "react";
import { IIconProps } from "types";

const AddNewForNewDaySvg = (props: IIconProps) => (
  <svg
    width={props.width ?? 26}
    height={props.height ?? 26}
    fill="none"
    viewBox="0 0 26 26"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13 8.667v8.667M17.334 13H8.667"
      stroke="#FFCF00"
      strokeWidth={1.219}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M13 22.75v0A9.75 9.75 0 0 1 3.25 13v0A9.75 9.75 0 0 1 13 3.25v0A9.75 9.75 0 0 1 22.75 13v0A9.75 9.75 0 0 1 13 22.75Z"
      stroke="#FFCF00"
      strokeWidth={1.219}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="2.44 2.44"
    />
  </svg>
);

export default AddNewForNewDaySvg;
