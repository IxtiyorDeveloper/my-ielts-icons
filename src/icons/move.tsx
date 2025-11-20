import * as React from "react";
import { IIconProps } from "types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 50}
    height={props.height || 50}
    fill="none"
    viewBox="0 0 50 50"
    {...props}
  >
    <path
      stroke="#329961"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3.13}
      d="M9.644 22.918h3.837c.69 0 1.335.341 1.722.912l1.905 2.799c.193.285.516.456.86.456h7.805a3.394 3.394 0 0 1 3.394 3.394v9.878a3.394 3.394 0 0 1-3.394 3.394H9.644a3.394 3.394 0 0 1-3.394-3.394V26.312a3.394 3.394 0 0 1 3.394-3.394Z"
      clipRule="evenodd"
    />
    <path
      stroke="#329961"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3.13}
      d="M20.832 18.75V9.644a3.394 3.394 0 0 1 3.394-3.394h3.837c.69 0 1.335.341 1.722.912L31.69 9.96c.195.285.517.456.862.456h7.804a3.394 3.394 0 0 1 3.394 3.394v9.878a3.394 3.394 0 0 1-3.394 3.394h-4.94M40.624 34.375v8.333M36.457 38.542l4.167-4.167M44.792 38.542l-4.167-4.167"
    />
  </svg>
);
export default SvgComponent;
