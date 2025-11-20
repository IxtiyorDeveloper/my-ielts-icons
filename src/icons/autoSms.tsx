import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const AutoSms: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 82}
    height={props.height || 82}
    fill="none"
    viewBox="0 0 82 82"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M43.776 61.037H29.853l-8.917 8.84c-2.45 2.432-6.616.694-6.616-2.757V31.582c0-3.458 4.182-5.192 6.63-2.745l25.574 25.574c2.444 2.444.713 6.626-2.748 6.626Z"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m63.6 21.363-7.41 7.41-4.448-4.445"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M64.342 37.662H51.003a6.668 6.668 0 0 1-6.669-6.67V17.655a6.668 6.668 0 0 1 6.67-6.67h13.338a6.668 6.668 0 0 1 6.67 6.67v13.339a6.668 6.668 0 0 1-6.67 6.67Z"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default AutoSms;
