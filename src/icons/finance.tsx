import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      stroke={props?.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
      d="M8.001 7.335v-.667M8.001 11.332v.667M6.844 10.856a.961.961 0 0 0 .824.478H8.399a.936.936 0 0 0 .227-1.845l-1.25-.314a.936.936 0 0 1 .228-1.843H8.335c.355 0 .65.195.822.477"
    />
    <path
      stroke={props?.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
      d="M12.667 13.667H3.333A1.333 1.333 0 0 1 2 12.333v-6C2 5.597 2.597 5 3.333 5h9.334C13.403 5 14 5.597 14 6.333v6c0 .737-.597 1.334-1.333 1.334Z"
      clipRule="evenodd"
    />
    <path
      stroke={props?.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
      d="M10.784 4.999V3.665c0-.736-.597-1.333-1.333-1.333H6.552c-.737 0-1.333.597-1.333 1.333V5"
    />
  </svg>
);
export default SvgComponent;
