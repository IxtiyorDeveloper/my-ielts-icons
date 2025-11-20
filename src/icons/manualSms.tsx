import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ManualSms: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 82}
    height={props.height || 82}
    fill="none"
    viewBox="0 0 82 82"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M40.997 17.652H17.654M40.998 17.664c14.734 0 26.678 11.944 26.678 26.678S55.732 71.02 40.998 71.02 14.32 59.076 14.32 44.342M27.659 7.652 17.654 17.657M27.659 27.668 17.654 17.664"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M51.003 46.844H38.305V33.785"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ManualSms;
