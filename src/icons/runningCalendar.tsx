import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M17.5 7.083h-15M9.167 4.786l-.005.004.005.004.004-.004-.004-.004M7.085 4.79l-.005.004.005.004.004-.004-.004-.005M4.999 4.79l-.004.004.004.004.004-.004-.004-.005"
      stroke={props.color ?? "#DDFADC"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.333 17.5H5A2.5 2.5 0 0 1 2.5 15V5A2.5 2.5 0 0 1 5 2.5h10A2.5 2.5 0 0 1 17.5 5v4.167"
      stroke={props.color ?? "#DDFADC"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M10.832 12.077v4.214a.419.419 0 0 0 .417.414 5.539 5.539 0 0 1 2.916.794c.88-.53 1.89-.805 2.917-.794a.421.421 0 0 0 .417-.415v-4.206a.416.416 0 0 0-.427-.418 5.96 5.96 0 0 0-2.907.787 5.962 5.962 0 0 0-2.91-.787.41.41 0 0 0-.423.41v0Z"
      stroke={props.color ?? "#DDFADC"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.167 12.451V17.5"
      stroke={props.color ?? "#DDFADC"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
