import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SmsBlackListSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 22}
    height={props.height || 22}
    viewBox="0 0 22 22"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#323232"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M18.333 12.382v-6.85M11.916 16.501H4.583a2.75 2.75 0 0 1-2.75-2.75v-8.22"
    />
    <path
      stroke={props.color || "#323232"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M8.374 10.097 2.828 7.176a1.864 1.864 0 0 1-.995-1.648v-.03c0-1.014.82-1.834 1.833-1.834H16.47c1.03 0 1.864.834 1.864 1.864v.018c0 .68-.377 1.305-.979 1.622l-5.562 2.93a3.666 3.666 0 0 1-3.418 0ZM13.671 19.627l-1.217-1.217a1.834 1.834 0 0 1-.537-1.297v-2.147c0-.486.193-.953.537-1.296l1.217-1.218c.344-.345.81-.538 1.297-.538h2.147c.486 0 .953.194 1.297.537l1.218 1.218c.344.344.537.81.537 1.297v2.147c0 .485-.193.952-.537 1.296l-1.218 1.218c-.343.344-.81.537-1.297.537h-2.147c-.486 0-.953-.193-1.296-.537v0Z"
      clipRule="evenodd"
    />
    <path
      stroke={props.color || "#323232"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M16.042 15.881v-1.608M16.042 17.652a.079.079 0 0 0-.079.08c0 .044.036.08.08.08a.08.08 0 0 0 0-.16"
    />
  </svg>
);

export default SmsBlackListSvg;
