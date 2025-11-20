import * as React from "react";
import {IIconProps} from "types";

const CalendarPickerSvg = (props:IIconProps) => (
  <svg
    width={24}
    height={24}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8.008 2.016a1 1 0 0 0-1 1 4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-10a4 4 0 0 0-4-4 1 1 0 0 0-2 0h-6a1 1 0 0 0-1-1Zm0 5h8a1 1 0 0 1 0 2h-8a1 1 0 0 1 0-2Zm5 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm-8 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
      fill={props.color||"#777E91"}
    />
  </svg>
);

export default CalendarPickerSvg;
