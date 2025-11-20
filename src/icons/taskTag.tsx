import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    viewBox="0 0 16 16"
    {...props}
  >
    <path
      stroke={props.color || "#FCFCFD"}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m6.467 10.3.766-4.6M8.768 10.3l.766-4.6M10.534 6.867H5.867M10.133 9.133H5.467"
    />
    <path
      stroke={props.color || "#FCFCFD"}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.667 14H5.333A3.334 3.334 0 0 1 2 10.667V5.333A3.334 3.334 0 0 1 5.333 2h5.334A3.334 3.334 0 0 1 14 5.333v5.334A3.334 3.334 0 0 1 10.667 14Z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgComponent;
