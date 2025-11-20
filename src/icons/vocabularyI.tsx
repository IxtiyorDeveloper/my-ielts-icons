import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const VocabularyISvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 17}
    height={props.height || 16}
    viewBox="0 0 17 16"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#090A0A"}
      d="M2.5 2v9h3v3h9V5h-3V2h-9Zm1 1h7v2.281L5.781 10H3.5V3ZM6 4v.5H4.5v1h2.469c-.065.574-.24 1.027-.532 1.344a2.271 2.271 0 0 1-.453-.203C5.633 6.43 5.5 6.209 5.5 6h-1c0 .596.367 1.092.86 1.422a4.134 4.134 0 0 1-.86.078v1c.887 0 1.625-.203 2.188-.578.261.045.527.078.812.078v-.938c.271-.455.416-.986.469-1.562H8.5v-1H7V4H6Zm5.219 2H13.5v7h-7v-2.281L11.219 6Zm-.719.922-.469 1.422-1 3-.031.078V12h1v-.438l.016-.062h.968l.016.063V12h1v-.578l-.031-.078-1-3-.469-1.422Zm0 3.14.14.438h-.28l.14-.438Z"
    />
  </svg>
);

export default VocabularyISvg;
