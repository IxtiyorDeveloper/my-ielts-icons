import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const GroupTypeSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 20}
    height={props?.height ?? 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    {...props}
  >
    <path
      d="M7.42 6.332c.666.667.666 1.667 0 2.333-.667.667-1.667.667-2.334 0C4.419 8 4.419 7 5.086 6.332c.667-.667 1.667-.667 2.333 0M14.835 5.582c.833.833.833 2.167 0 2.917s-2.167.833-2.917 0c-.75-.834-.833-2.167 0-2.917.75-.75 2.084-.75 2.917 0M17.086 14.997v-.833c0-1.417-1.083-2.5-2.5-2.5h-2.5c-1.417 0-2.5 1.083-2.5 2.5v.833M7.085 11.664H5.418c-1.417 0-2.5 1.083-2.5 2.5v.833"
      stroke={props?.color ?? "#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default GroupTypeSvg;
