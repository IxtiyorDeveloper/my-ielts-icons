import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 15}
    height={props.height || 15}
    viewBox="0 0 15 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.461 6.219a5.64 5.64 0 0 0-5.008 5.602v.357a6.653 6.653 0 0 1 5.008-2.402v1.883a.713.713 0 0 0 1.155.56l4.663-3.682a.688.688 0 0 0 0-1.08L8.616 3.773a.713.713 0 0 0-1.155.56V6.22Z"
      fill="#6084FF"
    />
  </svg>
);

export default SvgComponent;
