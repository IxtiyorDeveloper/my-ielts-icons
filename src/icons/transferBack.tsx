import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={18}
    height={18}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 18 18"
    {...props}
  >
    <path
      d="M8.276 10.687c3.324 0 6.15 1.71 7.237 4.104v-.729c0-4.354-3.2-7.905-7.237-8.171V2.488l-5.79 5.79 5.79 5.79V10.69"
      stroke={props.color || "#fff"}
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
