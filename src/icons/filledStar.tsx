import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const FilledStarSvg: FC<IIconProps> = (props) => (
    <svg
        width={26}
        height={26}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <circle cx={13} cy={13} r={13} fill="#FFCF00" />
        <path
            d="M12.072 6.962c.337-.835 1.518-.835 1.855 0l1.291 3.201a.333.333 0 0 0 .282.208l3.244.264c.88.072 1.242 1.165.58 1.748l-2.462 2.165a.334.334 0 0 0-.106.322l.787 3.578c.197.894-.81 1.56-1.556 1.03l-2.794-1.99a.334.334 0 0 0-.387 0l-2.794 1.99c-.746.53-1.754-.136-1.557-1.03l.787-3.578a.334.334 0 0 0-.105-.322l-2.462-2.165c-.663-.583-.3-1.676.58-1.747l3.243-.265a.333.333 0 0 0 .282-.208l1.292-3.201Z"
            fill="#12131A"
        />
    </svg>
);

export default FilledStarSvg;
