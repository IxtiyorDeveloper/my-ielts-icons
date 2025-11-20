import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const GroupStatSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 82}
    height={props.height ||82}
    fill="none"
    viewBox="0 0 82 82"
    {...props}
  >
    <circle
      cx={27.662}
      cy={29.365}
      r={11.638}
      stroke="#FCFCFD"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={5}
    />
    <circle
      cx={57.673}
      cy={32.665}
      r={8.337}
      stroke="#FCFCFD"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={5}
    />
    <path
      stroke="#FCFCFD"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={5}
      d="M7.652 67.681V64.29c0-7.336 5.946-13.282 13.283-13.282h13.452c7.336 0 13.282 5.946 13.282 13.282v3.391M57.672 51.008h3.675c7.336 0 13.282 5.946 13.282 13.282v3.391"
    />
  </svg>
);

export default GroupStatSvg;
