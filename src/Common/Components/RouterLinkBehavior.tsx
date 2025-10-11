import React from "react";
import { Link, LinkProps } from "react-router";

export const RouterLinkBehavior = React.forwardRef<HTMLAnchorElement, LinkProps>(function RouterLinkBehavior(
  itemProps,
  ref
) {
  return <Link ref={ref} {...itemProps} role={undefined} />;
});
