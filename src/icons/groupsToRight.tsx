import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 18}
    height={props.height || 18}
    fill="none"
    viewBox="0 0 18 18"
    {...props}
  >
    <circle
      cx={6.332}
      cy={6.671}
      r={2.328}
      stroke={props?.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
    />
    <circle
      cx={12.331}
      cy={7.331}
      r={1.667}
      stroke={props?.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
    />
    <path
      stroke={props?.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
      d="M2.328 14.335v-.679A2.656 2.656 0 0 1 4.985 11h2.69a2.656 2.656 0 0 1 2.657 2.656v.679M12.332 11h.735a2.656 2.656 0 0 1 2.656 2.656v.679"
    />
  </svg>
);
export default SvgComponent;
