import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ThinArrowRight: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 12}
    height={props.height || 12}
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9.5 6h-7M7 8.5 9.5 6M7 3.5 9.5 6"
      stroke={props.color??"#777E91"}
      strokeWidth={1.125}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ThinArrowRight;
