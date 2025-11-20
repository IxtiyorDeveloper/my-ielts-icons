import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const CakeSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 24}
    height={props.height || 24}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M2.996 11.743a2.251 2.251 0 0 0 2.251 2.251v0c.597.001 1.17-.236 1.592-.659a.952.952 0 0 1 1.318 0c.422.423.995.66 1.592.66v0c.597 0 1.17-.237 1.592-.66a.952.952 0 0 1 1.318 0c.422.423.995.66 1.592.66v0c.597 0 1.17-.237 1.591-.66a.953.953 0 0 1 1.319 0c.422.423.994.66 1.592.66v0a2.251 2.251 0 0 0 2.25-2.252v0a2.751 2.751 0 0 0-2.75-2.75H5.746a2.751 2.751 0 0 0-2.75 2.75Z"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22.004 21H1.996M7 8.993v-2M17.004 8.993v-2M12 8.993v-2M7 3.993v-1M12 3.993v-1M17.004 3.993v-1M20.003 17.5H3.996M20.004 21.004V13.93M3.996 21.004V13.93"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CakeSvg;
