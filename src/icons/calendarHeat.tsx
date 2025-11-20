import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const CalendarHateSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 22}
    height={props.height ?? 22}
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12.688 15.104v1.938c0 .426.24.816.621 1.006l.436.218a2.25 2.25 0 0 0 2.012 0l.435-.218c.381-.19.622-.58.622-1.006v-1.939"
      stroke={props.color ?? "#DFEAFF"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="m11.346 14.432 2.574 1.285a1.874 1.874 0 0 0 1.672 0l2.571-1.285a.623.623 0 0 0 0-1.115l-2.576-1.285a1.868 1.868 0 0 0-1.672 0l-2.571 1.285a.623.623 0 0 0 .002 1.115Z"
      stroke={props.color ?? "#DFEAFF"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.503 13.873v1.5M14.753 2.664V4.54M7.249 2.664V4.54M3.496 8.29h15.006M18.502 10.167V6.415a2.814 2.814 0 0 0-2.813-2.813h-9.38a2.814 2.814 0 0 0-2.813 2.813v8.441A2.814 2.814 0 0 0 6.31 17.67h3.856"
      stroke={props.color ?? "#DFEAFF"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CalendarHateSvg;
