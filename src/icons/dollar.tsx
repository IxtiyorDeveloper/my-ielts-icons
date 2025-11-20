import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 8}
    height={props.height || 12}
    viewBox="0 0 8 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M3 1a1 1 0 0 1 2 0 3 3 0 0 1 3 3 1 1 0 0 1-2 0 1 1 0 0 0-1-1H2.743a.743.743 0 0 0-.235 1.449l3.616 1.205A2.743 2.743 0 0 1 5.257 11H5a1 1 0 1 1-2 0 3 3 0 0 1-3-3 1 1 0 0 1 2 0 1 1 0 0 0 1 1H5.257a.743.743 0 0 0 .235-1.449L1.876 6.346A2.743 2.743 0 0 1 2.743 1H3Z"
      fill={props.color ?? "#70D088"}
    />
  </svg>
);

export default SvgComponent;
