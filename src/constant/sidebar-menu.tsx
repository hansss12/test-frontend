import { JSX } from "react";
import SvgRecolor from "../components/SVGRecolor";
import { menu1 } from "./icon";

export interface MenuItem {
  name: string;
  path: string;
  activeIcon: JSX.Element;
  icon: JSX.Element;
  expand?: boolean;
}

export const superAdminMenuItem: MenuItem[] = [
  {
    name: "Management User",
    path: "/user",
    activeIcon: <SvgRecolor svg={menu1} color="#FFFFFF" height="20" width="20" />,
    icon: <SvgRecolor svg={menu1} color="#000000" height="20" width="20" />,
  },
]