import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 14}
    height={props.height || 14}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="m11.95 11.383-.282.282c-.869.869-4.083 1.167-7.291-2.042C1.168 6.415 1.46 3.206 2.335 2.331l.286-.286a1.02 1.02 0 0 1 1.571.156l1.179 1.767c.27.405.216.944-.128 1.289l-.612.611a.497.497 0 0 0-.106.583c.186.357.574.978 1.31 1.714.736.736 1.356 1.124 1.714 1.31.196.102.426.05.582-.107l.612-.611a1.02 1.02 0 0 1 1.288-.128l1.762 1.174c.539.36.615 1.122.157 1.58Z"
      fill="#43A453"
    />
  </svg>
);

export default SvgComponent;
