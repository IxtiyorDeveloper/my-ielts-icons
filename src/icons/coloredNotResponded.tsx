import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ColoredNotResponded: FC<IIconProps> = (props) => (
  <svg
    {...props}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14.066 3.727 3.211 14.589M7.814 12.877c1.433 1.094 2.969 1.793 4.403 2.064.767.145 1.54-.079 2.077-.615l.47-.471a1.448 1.448 0 0 0 0-2.047l-.848-.85a1.085 1.085 0 0 0-1.535 0l-.654.655a.542.542 0 0 1-.598.12 8.785 8.785 0 0 1-1.392-.777M8.18 9.616a9.106 9.106 0 0 1-1.718-2.548.542.542 0 0 1 .12-.598l.593-.592c.486-.486.486-1.173.061-1.597l-.848-.85a1.447 1.447 0 0 0-2.047 0l-.472.473c-.536.536-.76 1.31-.615 2.077.344 1.819 1.38 3.801 3.036 5.528"
      stroke={props.color || "#E92857"}
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ColoredNotResponded;
