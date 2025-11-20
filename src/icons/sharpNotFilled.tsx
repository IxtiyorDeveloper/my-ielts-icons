import * as React from "react";
import { IIconProps } from "types";

const SharpNotFilledSvg = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 24}
    height={props.height || 24}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      stroke={props.color || "#FFDF3F"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.333}
      d="M12 17.235 6.179 20l1.209-6.12L3 9.392l6.179-.771L12 3l2.821 5.621L21 9.392l-4.388 4.488L17.821 20 12 17.235Z"
      clipRule="evenodd"
    />
  </svg>
);

export default SharpNotFilledSvg;
