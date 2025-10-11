import { List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { PopperWrapper } from "./Wrappers/PopperWrapper";
import { IExpandedListViewState } from "Common/Interfaces";

interface IExpandedListViewProps<T> extends IExpandedListViewState<T> {
  onClose: (event: Event | React.SyntheticEvent) => void;
  displayKey: keyof T;
  keyExtractor: (item: T) => string;
  hasIcon?: boolean;
  icon?: React.ReactNode;
}

export const ExpandedListView = <T,>(props: IExpandedListViewProps<T>) => {
  const { open, anchorEl, icon, hasIcon, onClose, list, displayKey, keyExtractor } = props;
  return (
    <PopperWrapper
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      placement="bottom-start"
      paperProps={{ sx: { maxHeight: 200, overflow: "auto" } }}
    >
      <List disablePadding dense>
        {list.map((item) => (
          <ListItem key={keyExtractor(item)}>
            {hasIcon && icon && <ListItemIcon>{icon}</ListItemIcon>}
            <ListItemText primary={`${item[displayKey]}`} />
          </ListItem>
        ))}
      </List>
    </PopperWrapper>
  );
};
