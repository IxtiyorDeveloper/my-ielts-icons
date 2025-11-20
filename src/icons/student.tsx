import * as React from "react";
import { IIconProps } from "types";

const StudentSvg = (props: IIconProps) => (
  <svg
    width={props?.width || 16}
    height={props?.height || 16}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    {...props}
  >
    <path
      d="M12.243 3.757a6 6 0 1 1-8.485 8.486 6 6 0 0 1 8.485-8.486"
      stroke={props.color || "#777E91"}
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.326 5.55A1.875 1.875 0 1 1 6.675 8.2 1.875 1.875 0 0 1 9.326 5.55M11.805 12.639A5.231 5.231 0 0 0 8 11a5.23 5.23 0 0 0-3.805 1.64"
      stroke={props.color || "#777E91"}
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default StudentSvg;
