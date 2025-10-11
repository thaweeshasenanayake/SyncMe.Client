import { To } from "react-router";
import { JSX } from "react";
import { SIDEBAR_LABELS } from "Common/Constants";

export interface ISideBarItem {
  label: SIDEBAR_LABELS | string;
  path: To;
  icon: JSX.Element | null;
  hasBorder?: boolean;
  permission?: string;
  tooltip?: string;
  hasMarginTop?: boolean;
}
